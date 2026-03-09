# Copyright (c) 2024, Suvaidyam and contributors
# For license information, please see license.txt

import frappe
import json
from frappe.model.document import Document
from frappe.utils import now_datetime


class CPChat(Document):
    pass


# ── Whitelisted API methods ───────────────────────────────────────────────────

@frappe.whitelist()
def get_my_chats(project=None, search=None, limit=50):
    """Return chats for the current user, optionally filtered."""
    filters = {"owner": frappe.session.user, "is_archived": 0}
    if project:
        filters["project"] = project

    chats = frappe.get_all(
        "CP Chat",
        filters=filters,
        fields=["name", "title", "project", "last_message_preview", "message_count", "creation", "modified"],
        order_by="modified desc",
        limit=int(limit),
    )

    if search:
        q = search.lower()
        chats = [c for c in chats if q in (c.title or "").lower()]

    return chats


@frappe.whitelist()
def create_chat(title, project=None):
    """Create a new empty chat and return it."""
    if not title:
        frappe.throw("Chat title is required")
    doc = frappe.get_doc({
        "doctype": "CP Chat",
        "title": title[:200],
        "project": project or None,
        "message_count": 0,
    })
    doc.insert(ignore_permissions=True)
    frappe.db.commit()
    return {"name": doc.name, "title": doc.title, "project": doc.project}


@frappe.whitelist()
def save_message(chat_name, role, content, attachments=None):
    """
    Insert a new CP Chat Message row directly (avoids child-table parent column issue).
    Also updates message_count and last_message_preview on the parent CP Chat.
    """
    if not chat_name:
        frappe.throw("chat_name is required")

    # Verify ownership without loading child rows
    owner = frappe.db.get_value("CP Chat", chat_name, "owner")
    if not owner:
        frappe.throw(f"Chat {chat_name} not found")
    if owner != frappe.session.user:
        frappe.throw("Not authorized")

    # Get next idx
    max_idx = frappe.db.sql(
        "SELECT COALESCE(MAX(idx), 0) FROM `tabCP Chat Message` WHERE parent_chat = %s",
        chat_name,
    )[0][0]
    next_idx = int(max_idx) + 1

    # Insert message directly
    msg_doc = frappe.get_doc({
        "doctype": "CP Chat Message",
        "parent_chat": chat_name,
        "role": role,
        "content": content,
        "attachments": json.dumps(attachments) if attachments else None,
        "timestamp": now_datetime(),
        "idx": next_idx,
    })
    msg_doc.insert(ignore_permissions=True)

    # Update parent chat stats
    new_count = frappe.db.count("CP Chat Message", {"parent_chat": chat_name})
    update_vals = {"message_count": new_count}
    if role == "assistant" and content:
        update_vals["last_message_preview"] = content[:120]

    frappe.db.set_value("CP Chat", chat_name, update_vals)
    frappe.db.commit()

    return {
        "name": chat_name,
        "message_count": new_count,
        "msg_name": msg_doc.name,
    }


@frappe.whitelist()
def get_chat_messages(chat_name):
    """Return full message list for a chat."""
    owner = frappe.db.get_value("CP Chat", chat_name, ["owner", "title", "project"], as_dict=True)
    if not owner:
        frappe.throw("Chat not found")
    if owner.owner != frappe.session.user:
        frappe.throw("Not authorized")

    messages = frappe.get_all(
        "CP Chat Message",
        filters={"parent_chat": chat_name},
        fields=["name", "role", "content", "attachments", "timestamp", "idx"],
        order_by="idx asc, creation asc",
    )

    return {
        "name": chat_name,
        "title": owner.title,
        "project": owner.project,
        "messages": [
            {
                "role": m.role,
                "content": m.content,
                "attachments": _safe_json(m.attachments),
                "timestamp": str(m.timestamp or ""),
            }
            for m in messages
        ],
    }


@frappe.whitelist()
def rename_chat(chat_name, new_title):
    if not new_title:
        frappe.throw("Title is required")
    owner = frappe.db.get_value("CP Chat", chat_name, "owner")
    if owner != frappe.session.user:
        frappe.throw("Not authorized")
    frappe.db.set_value("CP Chat", chat_name, "title", new_title[:200])
    frappe.db.commit()
    return {"name": chat_name, "title": new_title}


@frappe.whitelist()
def move_chat_to_project(chat_name, project):
    owner = frappe.db.get_value("CP Chat", chat_name, ["owner", "project"], as_dict=True)
    if owner.owner != frappe.session.user:
        frappe.throw("Not authorized")
    frappe.db.set_value("CP Chat", chat_name, "project", project or None)
    # Update counts
    if owner.project:
        _update_project_count(owner.project)
    if project:
        _update_project_count(project)
    frappe.db.commit()
    return {"status": "ok", "project": project}


@frappe.whitelist()
def archive_chat(chat_name):
    owner = frappe.db.get_value("CP Chat", chat_name, "owner")
    if owner != frappe.session.user:
        frappe.throw("Not authorized")
    frappe.db.set_value("CP Chat", chat_name, "is_archived", 1)
    frappe.db.commit()
    return {"status": "archived"}


@frappe.whitelist()
def delete_chat(chat_name):
    row = frappe.db.get_value("CP Chat", chat_name, ["owner", "project"], as_dict=True)
    if not row:
        frappe.throw("Chat not found")
    if row.owner != frappe.session.user:
        frappe.throw("Not authorized")

    # Delete all messages first
    frappe.db.delete("CP Chat Message", {"parent_chat": chat_name})
    frappe.delete_doc("CP Chat", chat_name, ignore_permissions=True)

    if row.project:
        _update_project_count(row.project)
    frappe.db.commit()
    return {"status": "deleted"}


def _update_project_count(project_name):
    try:
        count = frappe.db.count("CP Chat", {"project": project_name, "is_archived": 0})
        frappe.db.set_value("CP Project", project_name, {
            "chat_count": count,
            "last_activity": now_datetime(),
        })
    except Exception:
        pass


def _safe_json(val):
    if not val:
        return []
    try:
        return json.loads(val)
    except Exception:
        return []