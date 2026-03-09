# Copyright (c) 2024, Suvaidyam and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class CPProject(Document):
    def before_save(self):
        self.update_chat_count()

    def update_chat_count(self):
        self.chat_count = frappe.db.count(
            "CP Chat", filters={"project": self.name, "owner": frappe.session.user}
        )
        self.last_activity = frappe.utils.now_datetime()


# ── Whitelisted API methods ───────────────────────────────────────────────────

@frappe.whitelist()
def get_my_projects():
    """Return all non-archived projects owned by the current user."""
    projects = frappe.get_all(
        "CP Project",
        filters={"owner": frappe.session.user, "is_archived": 0},
        fields=["name", "project_name", "emoji", "color", "chat_count", "last_activity", "creation"],
        order_by="modified desc",
    )
    return projects


@frappe.whitelist()
def create_project(project_name, emoji="📁", color="#cc785c", description=""):
    """Create a new CP Project for the current user."""
    if not project_name:
        frappe.throw("Project name is required")

    # Check duplicate name for this user
    exists = frappe.db.exists(
        "CP Project",
        {"project_name": project_name, "owner": frappe.session.user, "is_archived": 0},
    )
    if exists:
        frappe.throw(f'Project "{project_name}" already exists')

    doc = frappe.get_doc(
        {
            "doctype": "CP Project",
            "project_name": project_name,
            "emoji": emoji or "📁",
            "color": color or "#cc785c",
            "description": description,
        }
    )
    doc.insert(ignore_permissions=True)
    frappe.db.commit()
    return doc.as_dict()


@frappe.whitelist()
def rename_project(project_id, new_name, emoji=None):
    """Rename project and optionally update emoji."""
    if not new_name:
        frappe.throw("Name is required")
    doc = frappe.get_doc("CP Project", project_id)
    if doc.owner != frappe.session.user:
        frappe.throw("Not authorized")
    doc.project_name = new_name
    if emoji:
        doc.emoji = emoji
    doc.save(ignore_permissions=True)
    frappe.db.commit()
    return doc.as_dict()


@frappe.whitelist()
def archive_project(project_id):
    doc = frappe.get_doc("CP Project", project_id)
    if doc.owner != frappe.session.user:
        frappe.throw("Not authorized")
    doc.is_archived = 1
    doc.save(ignore_permissions=True)
    frappe.db.commit()
    return {"status": "archived"}


@frappe.whitelist()
def delete_project(project_id):
    """Delete project and all its chats."""
    doc = frappe.get_doc("CP Project", project_id)
    if doc.owner != frappe.session.user:
        frappe.throw("Not authorized")
    # Delete child chats first
    chats = frappe.get_all("CP Chat", filters={"project": project_id}, pluck="name")
    for chat_name in chats:
        frappe.delete_doc("CP Chat", chat_name, ignore_permissions=True)
    frappe.delete_doc("CP Project", project_id, ignore_permissions=True)
    frappe.db.commit()
    return {"status": "deleted", "chats_deleted": len(chats)}