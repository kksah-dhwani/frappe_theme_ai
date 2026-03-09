// Copyright (c) 2024, Suvaidyam and contributors
// For license information, please see license.txt

// ── Template ──────────────────────────────────────────────────────────────────
frappe.templates["my_theme_command"] = `
<div class="cp-root">

  <!-- ── SIDEBAR ── -->
  <div class="cp-sidebar" id="cp-sidebar-{%= doc.name %}">
    <div class="cp-sb-top">
      <button class="cp-sb-toggle" title="Collapse sidebar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <line x1="9" y1="3" x2="9" y2="21"/>
        </svg>
      </button>
      <button class="cp-sb-newchat" title="New chat">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      </button>
    </div>

    <nav class="cp-sb-nav">
      <div class="cp-sb-search-wrap">
        <svg class="cp-sb-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input class="cp-sb-search" type="text" placeholder="Search chats…" autocomplete="off" />
        <button class="cp-sb-search-clear" style="display:none;" title="Clear">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </nav>

    <div class="cp-sb-section">
      <div class="cp-sb-section-hdr">
        <span>Projects</span>
        <button class="cp-sb-proj-add" title="New project">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      </div>
      <div class="cp-sb-projects" id="cp-sb-projects-{%= doc.name %}">
        <div class="cp-sb-empty">No projects yet</div>
      </div>
    </div>

    <div class="cp-sb-section cp-sb-section-chats">
      <div class="cp-sb-section-hdr"><span>Recents</span></div>
      <div class="cp-sb-chats" id="cp-sb-chats-{%= doc.name %}">
        <div class="cp-sb-empty">Start a chat to see history</div>
      </div>
    </div>

    <div class="cp-sb-footer">
      <div class="cp-sb-user" title="Change profile photo">
        <div class="cp-sb-avatar" title="Change profile photo">
          <span class="cp-avatar-letter">{%= user_first_name[0].toUpperCase() %}</span>
          <div class="cp-avatar-overlay">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>
          </div>
        </div>
        <input type="file" class="cp-avatar-input" accept="image/*" style="display:none;" />
        <div class="cp-sb-user-info">
          <div class="cp-sb-user-name">{%= user_fullname %}</div>
          <div class="cp-sb-user-plan">Frappe User</div>
        </div>
      </div>
    </div>
  </div>

  <!-- ── TOPBAR (shown when sidebar collapsed) ── -->
  <div class="cp-topbar">
    <button class="cp-icon-btn cp-topbar-toggle" title="Open sidebar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <line x1="9" y1="3" x2="9" y2="21"/>
      </svg>
    </button>
    <button class="cp-icon-btn cp-topbar-newchat" title="New chat">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    </button>
  </div>

  <!-- ── MAIN ── -->
  <div class="cp-main">

    <div class="cp-greeting">
      <span class="cp-asterisk">✳</span>
      {%= greeting %}, {%= user_first_name %}
    </div>

    <div class="cp-thread" id="cp-thread-{%= doc.name %}"></div>

    <div class="cp-input-section">
      <div class="cp-attachments" id="cp-attachments-{%= doc.name %}"></div>

      <div class="cp-input-box">
        <textarea class="cp-textarea" placeholder="How can I help you today?" rows="1"></textarea>
        <div class="cp-input-footer">
          <div class="cp-footer-left">
            <div class="cp-attach-wrap">
              <button class="cp-icon-btn cp-attach-trigger" title="Attach">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M21.44 11.05L12.25 20.24a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.42 17.41a2 2 0 01-2.83-2.83l8.49-8.48"/>
                </svg>
              </button>
              <div class="cp-attach-menu" style="display:none;">
                <button class="cp-attach-item cp-attach-file">
                  <span class="cp-attach-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </span>
                  Add file or photos
                </button>
                <button class="cp-attach-item cp-attach-screenshot">
                  <span class="cp-attach-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                  </span>
                  Take screenshot
                </button>
                <div class="cp-attach-divider"></div>
                <div class="cp-attach-item cp-attach-project-wrap">
                  <button class="cp-attach-project-btn">
                    <span class="cp-attach-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
                      </svg>
                    </span>
                    Add to project
                    <svg class="cp-proj-chevron" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                  <div class="cp-proj-hover-list" style="display:none;">
                    <div class="cp-proj-hover-empty">No projects yet</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="cp-footer-right">
            <div class="cp-model-badge">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5Z"/></svg>
              2.5 Flash
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <button class="cp-icon-btn cp-mic-btn" title="Voice input">
              <svg class="cp-mic-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <rect x="9" y="2" width="6" height="12" rx="3"/>
                <path d="M5 10a7 7 0 0014 0"/>
                <line x1="12" y1="19" x2="12" y2="22"/>
                <line x1="8" y1="22" x2="16" y2="22"/>
              </svg>
              <div class="cp-voice-bars cp-voice-bars-hidden">
                <div class="cp-voice-bar"></div><div class="cp-voice-bar"></div>
                <div class="cp-voice-bar"></div><div class="cp-voice-bar"></div>
                <div class="cp-voice-bar"></div>
              </div>
            </button>
            <button class="cp-send-btn cp-send-trigger" title="Send">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <line x1="12" y1="19" x2="12" y2="5"/>
                <polyline points="5 12 12 5 19 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="cp-pills">
        {% for(var i=0; i<pills.length; i++) { %}
          <button class="cp-pill" data-pill="{%= pills[i].action %}">{%= pills[i].icon %} {%= pills[i].label %}</button>
        {% } %}
      </div>
    </div>
  </div>

</div>
`;

// ── New Project Modal Template ─────────────────────────────────────────────────
const CP_NEW_PROJECT_MODAL = `
<div class="cp-modal-overlay" id="cp-new-proj-modal">
  <div class="cp-modal" role="dialog" aria-modal="true">
    <div class="cp-modal-header">
      <span class="cp-modal-title">Create project</span>
      <div class="cp-modal-header-actions">
        <button class="cp-modal-close" title="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="cp-modal-body">
      <label class="cp-modal-label">Project name</label>
      <div class="cp-modal-input-wrap">
        <button class="cp-modal-emoji-btn" title="Choose emoji">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        </button>
        <input class="cp-modal-input" type="text" placeholder="Project name…" autocomplete="off" maxlength="60" />
      </div>
      <div class="cp-modal-suggestions">
        <button class="cp-modal-sug" data-name="Investing">💰 Investing</button>
        <button class="cp-modal-sug" data-name="Homework">🎓 Homework</button>
        <button class="cp-modal-sug" data-name="Writing">✍️ Writing</button>
        <button class="cp-modal-sug" data-name="Travel">✈️ Travel</button>
        <button class="cp-modal-sug" data-name="Work">💼 Work</button>
        <button class="cp-modal-sug" data-name="Research">🔬 Research</button>
      </div>
      <p class="cp-modal-hint">Projects keep chats, files, and custom instructions in one place. Use them for ongoing work, or just to keep things tidy.</p>
    </div>
    <div class="cp-modal-footer">
      <button class="cp-modal-create-btn" disabled>Create project</button>
    </div>
  </div>
</div>
`;

// ── Form Events ───────────────────────────────────────────────────────────────
frappe.ui.form.on("My Theme", {
	refresh(frm) {
		add_customization_buttons(frm);
		renderCommandPlate(frm);
	},
	cloud_assets(frm) {
		frappe.theme_utils.new_doc("Cloud Assets", { enable: 1 });
	},
});

// ── Global wrapper reference (for toggle across refreshes) ───────────────────
let _cpWrapper = null;

// ── Avatar init helper ────────────────────────────────────────────────────────
function _initAvatarFromSession(wrapper) {
	const userImage =
		frappe.session.user_image || frappe.boot?.user_info?.[frappe.session.user]?.image || null;
	if (!userImage) return;
	const $av = wrapper.find(".cp-sb-avatar");
	if ($av.find("img.cp-avatar-img").length) return; // already showing image
	$av.empty().append(
		$("<img>").addClass("cp-avatar-img").attr({ src: userImage, alt: "avatar" }),
		$(
			`<div class="cp-avatar-overlay"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg></div>`,
		),
	);
}

// ── Render ────────────────────────────────────────────────────────────────────
function renderCommandPlate(frm) {
	const wrapper = frappe.theme_utils.get_wrapper(frm, "command");
	if (!wrapper) return;
	_cpWrapper = wrapper;

	frappe.theme_utils.render(wrapper, "my_theme_command", {
		doc: frm.doc,
		greeting: getGreeting(),
		user_first_name: frappe.session.user_fullname?.split(" ")[0] || "User",
		user_fullname: frappe.session.user_fullname || "User",
		pills: [
			{ icon: "⌨️", label: "Code", action: "code" },
			{ icon: "✏️", label: "Create", action: "create" },
			{ icon: "🎓", label: "Learn", action: "learn" },
			{ icon: "🖊️", label: "Write", action: "write" },
			{ icon: "☕", label: "Life stuff", action: "lifestuff" },
		],
	});

	bindEvents(wrapper, frm);

	// Restore sidebar state after every render (frappe re-renders on each refresh)
	const _sidebarOpen = localStorage.getItem("cp_sidebar_open") !== "0";
	wrapper.find(".cp-root").toggleClass("cp-sidebar-collapsed", !_sidebarOpen);

	// Init avatar from Frappe session (survives form re-renders)
	_initAvatarFromSession(wrapper);
}

// ── bindEvents ────────────────────────────────────────────────────────────────
function bindEvents(wrapper, frm) {
	const id = frm.doc.name;
	const $input = wrapper.find(".cp-textarea");
	const $thread = wrapper.find(".cp-thread");
	const $attachMenu = wrapper.find(".cp-attach-menu");
	const $attachArea = wrapper.find(".cp-attachments");
	const $mic = wrapper.find(".cp-mic-btn");
	const $greeting = wrapper.find(".cp-greeting");
	const $root = wrapper.find(".cp-root");

	// ── 1. Sidebar toggle ─────────────────────────────────────────────────────
	// Use a named helper that always reads the root from wrapper (never stale)
	const setSidebar = (open) => {
		wrapper.find(".cp-root").toggleClass("cp-sidebar-collapsed", !open);
		localStorage.setItem("cp_sidebar_open", open ? "1" : "0");
	};

	// Unbind first (prevents stacking on repeated refresh), then bind
	wrapper
		.find(".cp-sb-toggle")
		.off("click.cpsb")
		.on("click.cpsb", function (e) {
			e.stopPropagation();
			setSidebar(false);
		});
	wrapper
		.find(".cp-topbar-toggle")
		.off("click.cpsb")
		.on("click.cpsb", function (e) {
			e.stopPropagation();
			setSidebar(true);
		});

	// ── New Chat (sidebar + topbar) ───────────────────────────────────────────
	wrapper
		.find(".cp-sb-newchat, .cp-topbar-newchat")
		.off("click.cpnew")
		.on("click.cpnew", function () {
			_activeChatName = null;
			$thread.empty();
			$attachArea.empty();
			$input.val("").css("height", "auto");
			$greeting.show();
			wrapper.find(".cp-sb-search").val("");
			wrapper.find(".cp-sb-search-clear").hide();
			wrapper.find(".cp-sb-proj-item").removeClass("cp-sb-proj-active");
			renderSidebarChats(wrapper);
		});

	// ── 2. Sidebar search ─────────────────────────────────────────────────────
	const $searchInput = wrapper.find(".cp-sb-search");
	const $searchClear = wrapper.find(".cp-sb-search-clear");

	$searchInput
		.off("input.cpsearch keydown.cpsearch")
		.on("input.cpsearch", function () {
			const q = $(this).val().trim().toLowerCase();
			$searchClear.toggle(q.length > 0);
			renderSidebarChats(wrapper, q);
		})
		.on("keydown.cpsearch", function (e) {
			// Prevent Enter from bubbling (would submit forms or trigger other handlers)
			if (e.key === "Enter") {
				e.preventDefault();
				e.stopPropagation();
			}
			if (e.key === "Escape") {
				$(this).val("").trigger("input.cpsearch").blur();
			}
		});

	$searchClear.off("click.cpsearch").on("click.cpsearch", function () {
		$searchInput.val("").trigger("input.cpsearch").focus();
	});

	// ── 3. New project button → ChatGPT-style modal ───────────────────────────
	wrapper
		.find(".cp-sb-proj-add")
		.off("click.cpproj")
		.on("click.cpproj", function (e) {
			e.stopPropagation();
			openNewProjectModal(id, wrapper);
		});

	// ── Auto-resize textarea ──────────────────────────────────────────────────
	$input.off("input.cpresize").on("input.cpresize", function () {
		this.style.height = "auto";
		this.style.height = Math.min(this.scrollHeight, 180) + "px";
	});

	// ── Send ──────────────────────────────────────────────────────────────────
	$input.off("keydown.cpsend").on("keydown.cpsend", function (e) {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			sendMessage($input, $thread, $attachArea, $greeting, id, wrapper);
		}
	});
	wrapper
		.find(".cp-send-trigger")
		.off("click.cpsend")
		.on("click.cpsend", () => {
			sendMessage($input, $thread, $attachArea, $greeting, id, wrapper);
		});

	// ── Pills ─────────────────────────────────────────────────────────────────
	wrapper.off("click.cppill", ".cp-pill").on("click.cppill", ".cp-pill", function () {
		const label = $(this).text().trim().replace(/^.\s*/, "");
		$input.val(`${label}: `).trigger("focus").trigger("input.cpresize");
	});

	// ── Attach menu toggle ────────────────────────────────────────────────────
	wrapper
		.find(".cp-attach-trigger")
		.off("click.cpattach")
		.on("click.cpattach", function (e) {
			e.stopPropagation();
			const isOpen = $attachMenu.is(":visible");
			$attachMenu.hide();
			if (!isOpen) {
				populateProjHoverList(wrapper);
				$attachMenu.fadeIn(120);
			}
		});

	$(document).on("click.cpAttach_" + id, (e) => {
		if (!$(e.target).closest(".cp-attach-menu, .cp-attach-trigger").length) {
			$attachMenu.hide();
		}
	});

	// ── File upload ───────────────────────────────────────────────────────────
	wrapper.find(".cp-attach-file").on("click", function (e) {
		e.stopPropagation();
		$attachMenu.hide();
		const input = document.createElement("input");
		input.type = "file";
		input.multiple = true;
		input.accept =
			"image/*,application/pdf,text/*,video/*,audio/*,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar";
		input.onchange = function () {
			Array.from(this.files).forEach((f) => addFileChip($attachArea, f));
		};
		input.click();
	});

	// ── Screenshot ────────────────────────────────────────────────────────────
	wrapper.find(".cp-attach-screenshot").on("click", async function (e) {
		e.stopPropagation();
		$attachMenu.hide();
		try {
			const stream = await navigator.mediaDevices.getDisplayMedia({
				video: { cursor: "always" },
				audio: false,
			});
			const video = document.createElement("video");
			video.muted = true;
			video.playsInline = true;
			const ready = new Promise((res) => {
				video.onloadedmetadata = res;
			});
			video.srcObject = stream;
			await ready;
			await video.play();
			await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
			const w = video.videoWidth || 1280,
				h = video.videoHeight || 720;
			const canvas = document.createElement("canvas");
			canvas.width = w;
			canvas.height = h;
			canvas.getContext("2d").drawImage(video, 0, 0, w, h);
			stream.getTracks().forEach((t) => t.stop());
			video.srcObject = null;
			const dataUrl = canvas.toDataURL("image/png");
			canvas.toBlob((blob) => {
				if (!blob) return;
				addFileChip(
					$attachArea,
					new File([blob], `screenshot_${Date.now()}.png`, { type: "image/png" }),
					dataUrl,
				);
				frappe.show_alert({ message: "Screenshot captured ✓", indicator: "green" }, 3);
			}, "image/png");
		} catch (err) {
			frappe.show_alert(
				{
					message:
						err.name === "NotAllowedError"
							? "Screenshot cancelled"
							: `Error: ${err.message}`,
					indicator: err.name === "NotAllowedError" ? "orange" : "red",
				},
				3,
			);
		}
	});

	// ── 5. Add to project — hover list (NO panel anymore) ────────────────────
	const $projWrap = wrapper.find(".cp-attach-project-wrap");
	const $projHoverList = wrapper.find(".cp-proj-hover-list");

	$projWrap
		.on("mouseenter", function () {
			populateProjHoverList(wrapper);
			$projHoverList.stop(true, true).fadeIn(120);
		})
		.on("mouseleave", function () {
			$projHoverList.stop(true, true).fadeOut(100);
		});

	$projHoverList
		.on("mouseenter", function () {
			$(this).stop(true, true).show();
		})
		.on("mouseleave", function () {
			$(this).stop(true, true).fadeOut(100);
		});

	// Click on a project in hover list → tag current chat with this project
	wrapper.on("click", ".cp-proj-hover-item", function (e) {
		e.stopPropagation();
		const projName = $(this).data("projname");
		const projLabel = $(this).find(".cp-proj-hover-name").text();
		if (_activeChatName) {
			cpCall("cp_chat.cp_chat.move_chat_to_project", {
				chat_name: _activeChatName,
				project: projName,
			}).then(() => {
				refreshSidebar(wrapper);
				frappe.show_alert(
					{ message: `Chat added to "${projLabel}" ✓`, indicator: "green" },
					3,
				);
			});
		} else {
			// No active chat — just show as a chip reminder
			$attachArea.append(
				buildChip(`
				<div class="cp-chip-file-icon">📁</div>
				<div class="cp-chip-meta">
					<span class="cp-chip-name">${frappe.utils.escape_html(projLabel)}</span>
					<span class="cp-chip-size">Project</span>
				</div>`),
			);
			frappe.show_alert(
				{ message: `Will add to "${projLabel}" on send`, indicator: "blue" },
				3,
			);
		}
		$attachMenu.hide();
	});

	// Remove chip
	$attachArea.on("click", ".cp-chip-remove", function (e) {
		e.stopPropagation();
		$(this).closest(".cp-chip").remove();
	});

	// Image lightbox
	const openLb = function (e) {
		e.stopPropagation();
		openImageLightbox(
			$(this).find(".cp-chip-img").attr("src"),
			$(this).closest(".cp-chip").find(".cp-chip-name").text(),
		);
	};
	$attachArea.on("click", ".cp-chip-img-wrap", openLb);
	$thread.on("click", ".cp-chip-img-wrap", openLb);

	// ── Mic ───────────────────────────────────────────────────────────────────
	bindMic($mic, $input, id);

	// ── 6. Profile image change ───────────────────────────────────────────────
	const $avatarWrap = wrapper.find(".cp-sb-avatar");
	const $avatarInput = wrapper.find(".cp-avatar-input");

	$avatarWrap.on("click", function (e) {
		e.stopPropagation();
		$avatarInput.trigger("click");
	});

	$avatarInput.on("change", function () {
		const file = this.files[0];
		if (!file) return;

		// Immediate local preview
		const reader = new FileReader();
		reader.onload = (ev) => {
			const src = ev.target.result;
			$avatarWrap
				.empty()
				.append(
					$(`<img class="cp-avatar-img" src="${src}" alt="avatar" />`),
					$(
						`<div class="cp-avatar-overlay"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg></div>`,
					),
				);
		};
		reader.readAsDataURL(file);

		// Upload via Frappe API
		frappe.show_alert({ message: "Uploading photo…", indicator: "blue" }, 4);
		const formData = new FormData();
		formData.append("file", file, file.name);
		formData.append("is_private", "0");
		formData.append("folder", "Home/Attachments");
		formData.append("doctype", "User");
		formData.append("docname", frappe.session.user);
		formData.append("fieldname", "user_image");

		fetch("/api/method/upload_file", {
			method: "POST",
			headers: { "X-Frappe-CSRF-Token": frappe.csrf_token },
			body: formData,
		})
			.then((r) => r.json())
			.then((data) => {
				if (data.exc) throw new Error(data.exc);
				const fileUrl = data.message?.file_url;
				if (!fileUrl) throw new Error("No file_url in response");
				// Persist to server — user_image already set via fieldname above,
				// but do an explicit set_value to be sure
				return frappe
					.call({
						method: "frappe.client.set_value",
						args: {
							doctype: "User",
							name: frappe.session.user,
							fieldname: "user_image",
							value: fileUrl,
						},
					})
					.then(() => fileUrl);
			})
			.then((fileUrl) => {
				$avatarWrap.find(".cp-avatar-img").attr("src", fileUrl);
				// Persist into Frappe session so re-renders don't wipe the image
				frappe.session.user_image = fileUrl;
				if (frappe.boot?.user_info?.[frappe.session.user]) {
					frappe.boot.user_info[frappe.session.user].image = fileUrl;
				}
				frappe.show_alert({ message: "Profile photo updated ✓", indicator: "green" }, 3);
			})
			.catch((err) => {
				console.error("Avatar upload error:", err);
				frappe.show_alert(
					{ message: "Photo upload failed: " + (err.message || err), indicator: "red" },
					4,
				);
			});
	});

	// ── Init: bind context menus + load sidebar from DB ──────────────────────
	bindContextMenus(wrapper);
	refreshSidebar(wrapper);
}

// ── API helpers ───────────────────────────────────────────────────────────────
const CP_APP = "frappe_theme"; // change if your app name differs

function cpCall(method, args = {}) {
	return frappe
		.call({ method: `${CP_APP}.frappe_theme.doctype.${method}`, args })
		.then((r) => r.message);
}

// ── Runtime cache (refreshed from DB on each sidebar load) ───────────────────
let _cpProjectsCache = []; // [{name, project_name, emoji, chat_count, ...}]
let _cpChatsCache = []; // [{name, title, project, modified, ...}]
let _activeChatName = null; // currently open CP Chat docname

// ── 3. New Project Modal (ChatGPT style) ──────────────────────────────────────
function openNewProjectModal(id, wrapper) {
	$("#cp-new-proj-modal").remove();
	$("body").append(CP_NEW_PROJECT_MODAL);
	const $modal = $("#cp-new-proj-modal");
	const $input = $modal.find(".cp-modal-input");
	const $createBtn = $modal.find(".cp-modal-create-btn");

	requestAnimationFrame(() => $modal.addClass("cp-modal-visible"));
	$input.focus();

	$input.on("input", function () {
		const val = $(this).val().trim();
		$createBtn.prop("disabled", !val);
		$createBtn.toggleClass("cp-modal-create-active", !!val);
	});

	$modal.on("click", ".cp-modal-sug", function () {
		$input.val($(this).data("name")).trigger("input").focus();
		$modal.find(".cp-modal-sug").removeClass("cp-modal-sug-active");
		$(this).addClass("cp-modal-sug-active");
	});

	const doCreate = () => {
		const name = $input.val().trim();
		if (!name) return;
		$createBtn.prop("disabled", true).text("Creating…");
		cpCall("cp_project.cp_project.create_project", { project_name: name })
			.then((proj) => {
				closeModal($modal);
				_cpProjectsCache.unshift(proj);
				renderSidebarProjects(wrapper);
				populateProjHoverList(wrapper);
				frappe.show_alert(
					{ message: `Project "${name}" created ✓`, indicator: "green" },
					3,
				);
			})
			.catch((err) => {
				$createBtn.prop("disabled", false).text("Create project");
				frappe.show_alert(
					{ message: err.message || "Error creating project", indicator: "red" },
					3,
				);
			});
	};

	$createBtn.on("click", doCreate);
	$input.on("keydown", (e) => {
		if (e.key === "Enter") doCreate();
	});
	$modal.find(".cp-modal-close").on("click", () => closeModal($modal));
	$modal.on("click", function (e) {
		if ($(e.target).is($modal)) closeModal($modal);
	});
	$(document).one("keydown.cpModal", (e) => {
		if (e.key === "Escape") closeModal($modal);
	});
}

function closeModal($modal) {
	$(document).off("keydown.cpModal");
	$modal.removeClass("cp-modal-visible");
	setTimeout(() => $modal.remove(), 220);
}

// ── Populate hover project list (uses cache) ──────────────────────────────────
function populateProjHoverList(wrapper) {
	const $list = wrapper.find(".cp-proj-hover-list");
	if (!_cpProjectsCache.length) {
		$list.html(
			`<div class="cp-proj-hover-empty">No projects yet.<br><small>Create one in the sidebar ↖</small></div>`,
		);
	} else {
		$list.html(
			_cpProjectsCache
				.map(
					(p) => `
				<div class="cp-proj-hover-item" data-projname="${frappe.utils.escape_html(p.name)}">
					<span class="cp-proj-hover-dot" style="background:${p.color || "#cc785c"}"></span>
					<span class="cp-proj-hover-emoji">${p.emoji || "📁"}</span>
					<span class="cp-proj-hover-name">${frappe.utils.escape_html(p.project_name)}</span>
					<span class="cp-proj-hover-count">${p.chat_count || 0}</span>
				</div>
			`,
				)
				.join(""),
		);
	}
}

// ── Sidebar render helpers ────────────────────────────────────────────────────
function _itemActionsHtml(type) {
	if (type === "project") {
		return `<div class="cp-sb-item-actions">
			<button class="cp-item-act cp-item-act-rename" title="Rename" data-act="rename">✏️</button>
			<button class="cp-item-act cp-item-act-icon"   title="Change icon" data-act="icon">😊</button>
			<button class="cp-item-act cp-item-act-delete" title="Delete" data-act="delete">🗑️</button>
		</div>`;
	}
	return `<div class="cp-sb-item-actions">
		<button class="cp-item-act cp-item-act-rename" title="Rename" data-act="rename">✏️</button>
		<button class="cp-item-act cp-item-act-proj"   title="Add to project" data-act="proj">📁</button>
		<button class="cp-item-act cp-item-act-delete" title="Delete" data-act="delete">🗑️</button>
	</div>`;
}

function renderSidebarProjects(wrapper) {
	const $projList = wrapper.find(".cp-sb-projects");
	if (!_cpProjectsCache.length) {
		$projList.html(`<div class="cp-sb-empty">No projects yet</div>`);
		return;
	}
	$projList.html(
		_cpProjectsCache
			.map(
				(p) => `
			<div class="cp-sb-proj-item" data-projname="${frappe.utils.escape_html(p.name)}" title="${frappe.utils.escape_html(p.project_name)}">
				<span class="cp-sb-proj-emoji">${p.emoji || "📁"}</span>
				<span class="cp-sb-proj-name">${frappe.utils.escape_html(p.project_name)}</span>
				<span class="cp-sb-proj-count">${p.chat_count || 0}</span>
				${_itemActionsHtml("project")}
			</div>`,
			)
			.join(""),
	);
}

function renderSidebarChats(wrapper, searchQuery = "") {
	const q = (searchQuery || "").toLowerCase();
	const filtered = q
		? _cpChatsCache.filter((c) => (c.title || "").toLowerCase().includes(q))
		: _cpChatsCache;

	const $chatList = wrapper.find(".cp-sb-chats");
	if (!filtered.length) {
		$chatList.html(
			q
				? `<div class="cp-sb-empty">No results for "${frappe.utils.escape_html(q)}"</div>`
				: `<div class="cp-sb-empty">Start a chat to see history</div>`,
		);
		return;
	}
	const groups = _groupChatsByTime(filtered);
	const ORDER = ["today", "thisWeek", "thisMonth", "older"];
	const LABELS = {
		today: "Today",
		thisWeek: "This Week",
		thisMonth: "This Month",
		older: "Older",
	};
	let html = "";
	ORDER.forEach((key) => {
		if (!groups[key].length) return;
		html += `<div class="cp-sb-group-hdr">${LABELS[key]}</div>`;
		html += groups[key]
			.map((c) => {
				const titleEsc = frappe.utils.escape_html(truncate(c.title || "Untitled", 30));
				const highlighted = q ? _highlight(titleEsc, q) : titleEsc;
				const isActive = c.name === _activeChatName ? " cp-sb-chat-active" : "";
				return `
			<div class="cp-sb-chat-item${isActive}" data-chatname="${frappe.utils.escape_html(c.name)}">
				<span class="cp-sb-chat-title">${highlighted}</span>
				<span class="cp-sb-chat-time">${_relativeTime(c.modified)}</span>
				${_itemActionsHtml("chat")}
			</div>`;
			})
			.join("");
	});
	$chatList.html(html);
}

// ── Full sidebar refresh from DB ──────────────────────────────────────────────
function refreshSidebar(wrapper, searchQuery = "") {
	// Reload projects
	cpCall("cp_project.cp_project.get_my_projects")
		.then((projects) => {
			_cpProjectsCache = projects || [];
			renderSidebarProjects(wrapper);
			populateProjHoverList(wrapper);
		})
		.catch(() => {
			/* fail silently */
		});

	// Reload chats
	cpCall("cp_chat.cp_chat.get_my_chats", { limit: 60 })
		.then((chats) => {
			_cpChatsCache = chats || [];
			renderSidebarChats(wrapper, searchQuery);
		})
		.catch(() => {
			/* fail silently */
		});
}

function _groupChatsByTime(chats) {
	const now = Date.now();
	const DAY = 86400000;
	const today = [],
		thisWeek = [],
		thisMonth = [],
		older = [];
	chats.forEach((c) => {
		const diff = now - new Date(c.modified).getTime();
		if (diff < DAY) today.push(c);
		else if (diff < 7 * DAY) thisWeek.push(c);
		else if (diff < 30 * DAY) thisMonth.push(c);
		else older.push(c);
	});
	return { today, thisWeek, thisMonth, older };
}

function _highlight(text, query) {
	if (!query) return text;
	const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
	return text.replace(re, '<mark class="cp-search-mark">$1</mark>');
}

// ── Sidebar item actions (hover buttons) ─────────────────────────────────────
// All delegated on wrapper, always .off() first to prevent stacking.
function bindContextMenus(wrapper) {
	// ── Project action buttons ────────────────────────────────────────────────
	wrapper
		.off("click.cpProjAct", ".cp-sb-proj-item .cp-item-act")
		.on("click.cpProjAct", ".cp-sb-proj-item .cp-item-act", function (e) {
			e.stopPropagation();
			const $item = $(this).closest(".cp-sb-proj-item");
			const projName = $item.data("projname");
			const projLabel = $item.find(".cp-sb-proj-name").text().trim();
			const act = $(this).data("act");

			if (act === "rename") {
				frappe.prompt(
					{
						label: "New name",
						fieldname: "name",
						fieldtype: "Data",
						default: projLabel,
						reqd: 1,
					},
					({ name: newName }) => {
						cpCall("cp_project.cp_project.rename_project", {
							project_id: projName,
							new_name: newName,
						}).then(() => {
							refreshSidebar(wrapper);
							frappe.show_alert(
								{ message: "Project renamed ✓", indicator: "green" },
								3,
							);
						});
					},
					"Rename Project",
					"Rename",
				);
			} else if (act === "icon") {
				_openEmojiPicker($item.find(".cp-sb-proj-emoji"), (emoji) => {
					cpCall("cp_project.cp_project.rename_project", {
						project_id: projName,
						new_name: projLabel,
						emoji,
					})
						.then(() => {
							refreshSidebar(wrapper);
							frappe.show_alert(
								{ message: "Icon updated ✓", indicator: "green" },
								2,
							);
						})
						.catch(() => {
							// fallback: update only emoji via create API
							frappe.db
								.set_value("CP Project", projName, "emoji", emoji)
								.then(() => {
									refreshSidebar(wrapper);
								});
						});
				});
			} else if (act === "delete") {
				frappe.confirm(
					`Delete project "<b>${frappe.utils.escape_html(projLabel)}</b>" and all its chats?`,
					() => {
						cpCall("cp_project.cp_project.delete_project", {
							project_id: projName,
						}).then((r) => {
							refreshSidebar(wrapper);
							frappe.show_alert(
								{
									message: `Deleted (${r.chats_deleted || 0} chats removed)`,
									indicator: "green",
								},
								4,
							);
						});
					},
				);
			}
		});

	// ── Chat action buttons ───────────────────────────────────────────────────
	wrapper
		.off("click.cpChatAct", ".cp-sb-chat-item .cp-item-act")
		.on("click.cpChatAct", ".cp-sb-chat-item .cp-item-act", function (e) {
			e.stopPropagation();
			const $item = $(this).closest(".cp-sb-chat-item");
			const chatName = $item.data("chatname");
			const chatTitle = $item.find(".cp-sb-chat-title").text().trim();
			const act = $(this).data("act");

			if (act === "rename") {
				frappe.prompt(
					{
						label: "New title",
						fieldname: "title",
						fieldtype: "Data",
						default: chatTitle,
						reqd: 1,
					},
					({ title: newTitle }) => {
						cpCall("cp_chat.cp_chat.rename_chat", {
							chat_name: chatName,
							new_title: newTitle,
						}).then(() => {
							const c = _cpChatsCache.find((x) => x.name === chatName);
							if (c) c.title = newTitle;
							renderSidebarChats(wrapper);
							frappe.show_alert(
								{ message: "Chat renamed ✓", indicator: "green" },
								3,
							);
						});
					},
					"Rename Chat",
					"Rename",
				);
			} else if (act === "proj") {
				// Show floating project picker near the button
				_showProjectPicker($(this), chatName, wrapper);
			} else if (act === "delete") {
				frappe.confirm(
					`Delete chat "<b>${frappe.utils.escape_html(chatTitle)}</b>"?`,
					() => {
						cpCall("cp_chat.cp_chat.delete_chat", { chat_name: chatName }).then(() => {
							if (_activeChatName === chatName) _activeChatName = null;
							_cpChatsCache = _cpChatsCache.filter((x) => x.name !== chatName);
							renderSidebarChats(wrapper);
							frappe.show_alert(
								{ message: "Chat deleted ✓", indicator: "green" },
								3,
							);
						});
					},
				);
			}
		});

	// ── Click project row (not action buttons) → filter chats ────────────────
	wrapper
		.off("click.cpProjRow", ".cp-sb-proj-item")
		.on("click.cpProjRow", ".cp-sb-proj-item", function (e) {
			if ($(e.target).closest(".cp-item-act").length) return; // ignore action btn clicks
			const projName = $(this).data("projname");
			wrapper.find(".cp-sb-proj-item").removeClass("cp-sb-proj-active");
			$(this).addClass("cp-sb-proj-active");
			const filtered = _cpChatsCache.filter((c) => c.project === projName);
			const $chatList = wrapper.find(".cp-sb-chats");
			if (!filtered.length) {
				$chatList.html(`<div class="cp-sb-empty">No chats in this project yet</div>`);
			} else {
				const saved = _cpChatsCache;
				_cpChatsCache = filtered;
				renderSidebarChats(wrapper);
				_cpChatsCache = saved;
			}
		});

	// ── Click chat row (not action buttons) → load messages ──────────────────
	wrapper
		.off("click.cpChatRow", ".cp-sb-chat-item")
		.on("click.cpChatRow", ".cp-sb-chat-item", function (e) {
			if ($(e.target).closest(".cp-item-act").length) return;
			loadChat($(this).data("chatname"), wrapper);
		});

	// Dismiss floating pickers on outside click
	$(document)
		.off("click.cpPickerDismiss")
		.on("click.cpPickerDismiss", function (e) {
			if (!$(e.target).closest(".cp-float-picker").length) {
				$(".cp-float-picker").remove();
			}
		});
}

// ── Floating project picker (for "Add to project" action on chat) ─────────────
function _showProjectPicker($anchor, chatName, wrapper) {
	$(".cp-float-picker").remove();
	if (!_cpProjectsCache.length) {
		frappe.show_alert(
			{ message: "No projects yet — create one first", indicator: "orange" },
			3,
		);
		return;
	}
	const $picker = $(`<div class="cp-float-picker"></div>`);
	$picker.append(`<div class="cp-float-picker-hdr">Move to project</div>`);
	_cpProjectsCache.forEach((p) => {
		const $opt = $(
			`<button class="cp-float-picker-opt">${p.emoji || "📁"} ${frappe.utils.escape_html(p.project_name)}</button>`,
		);
		$opt.on("click", function (e) {
			e.stopPropagation();
			$picker.remove();
			cpCall("cp_chat.cp_chat.move_chat_to_project", {
				chat_name: chatName,
				project: p.name,
			}).then(() => {
				refreshSidebar(wrapper);
				frappe.show_alert(
					{ message: `Moved to "${p.project_name}" ✓`, indicator: "green" },
					3,
				);
			});
		});
		$picker.append($opt);
	});
	// Position near anchor
	const off = $anchor.offset();
	$picker.css({ top: off.top + $anchor.outerHeight() + 2, left: off.left });
	$("body").append($picker);
}

// ── Emoji picker (simple inline grid) ────────────────────────────────────────
const EMOJIS = [
	"📁",
	"💼",
	"🎓",
	"✈️",
	"💰",
	"🔬",
	"✍️",
	"☕",
	"🎮",
	"🏋️",
	"🌱",
	"🔑",
	"⭐",
	"💡",
	"🎯",
	"🏠",
	"🎵",
	"📚",
	"🛠️",
	"🌍",
];
function _openEmojiPicker($emojiEl, onSelect) {
	$(".cp-float-picker").remove();
	const $picker = $(`<div class="cp-float-picker cp-emoji-picker"></div>`);
	EMOJIS.forEach((em) => {
		const $btn = $(`<button class="cp-emoji-opt" title="${em}">${em}</button>`);
		$btn.on("click", function (e) {
			e.stopPropagation();
			$picker.remove();
			$emojiEl.text(em);
			onSelect(em);
		});
		$picker.append($btn);
	});
	const off = $emojiEl.offset();
	$picker.css({ top: off.top + $emojiEl.outerHeight() + 2, left: off.left });
	$("body").append($picker);
}

function showContextMenu(e, items) {
	$(".cp-context-menu").remove();
	const $menu = $(`<div class="cp-context-menu"></div>`);
	items.forEach((item) => {
		const $item = $(`<button class="cp-ctx-item ${item.cls || ""}">${item.label}</button>`);
		$item.on("click", () => {
			$menu.remove();
			item.action();
		});
		$menu.append($item);
	});
	$menu.css({ top: e.clientY, left: e.clientX });
	$("body").append($menu);
	// Auto position if off-screen
	const rect = $menu[0].getBoundingClientRect();
	if (rect.right > window.innerWidth) $menu.css("left", e.clientX - rect.width);
	if (rect.bottom > window.innerHeight) $menu.css("top", e.clientY - rect.height);
	$(document).one("click.cpCtx mousedown.cpCtx", () => $menu.remove());
}

// ── Load a past chat into the thread ─────────────────────────────────────────
function loadChat(chatName, wrapper) {
	const $thread = wrapper.find(".cp-thread");
	const $greeting = wrapper.find(".cp-greeting");
	$thread.html(
		`<div class="cp-loading-chat"><span class="cp-typing-dot"></span><span class="cp-typing-dot"></span><span class="cp-typing-dot"></span></div>`,
	);
	$greeting.hide();

	cpCall("cp_chat.cp_chat.get_chat_messages", { chat_name: chatName })
		.then((data) => {
			_activeChatName = chatName;
			renderSidebarChats(wrapper);
			$thread.empty();
			(data.messages || []).forEach((msg) => {
				if (msg.role === "user") {
					const $b = $(
						`<div class="cp-bubble cp-bubble-user"><div class="cp-bubble-text">${frappe.utils.escape_html(msg.content)}</div></div>`,
					);
					$thread.append($b);
				} else {
					const $b = $(
						`<div class="cp-bubble cp-bubble-ai"><div class="cp-bubble-ai-header"><span class="cp-response-asterisk">✳</span> Claude</div><div class="cp-bubble-body">${frappe.utils.escape_html(msg.content)}</div></div>`,
					);
					$thread.append($b);
				}
			});
			scrollToBottom($thread);
		})
		.catch(() => {
			$thread.html(`<div class="cp-sb-empty">Could not load chat</div>`);
		});
}

// ── Image Lightbox ────────────────────────────────────────────────────────────
function openImageLightbox(src, name) {
	if (!src) return;
	$("#cp-lightbox").remove();
	const $lb = $(`
		<div id="cp-lightbox">
			<div class="cp-lb-backdrop"></div>
			<div class="cp-lb-container">
				<div class="cp-lb-header">
					<span class="cp-lb-title">${frappe.utils.escape_html(name || "Image")}</span>
					<div class="cp-lb-actions">
						<a class="cp-lb-btn" href="${src}" download="${frappe.utils.escape_html(name || "image.png")}" title="Download">
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
								<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
							</svg>
						</a>
						<button class="cp-lb-btn cp-lb-close" title="Close">
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
								<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
							</svg>
						</button>
					</div>
				</div>
				<div class="cp-lb-body"><img class="cp-lb-img" src="${src}" alt="" /></div>
			</div>
		</div>`);
	$("body").append($lb);
	requestAnimationFrame(() => $lb.addClass("cp-lb-visible"));
	$lb.find(".cp-lb-backdrop, .cp-lb-close").on("click", () => {
		$lb.removeClass("cp-lb-visible");
		setTimeout(() => $lb.remove(), 200);
	});
	$(document).one("keydown.cpLightbox", (e) => {
		if (e.key === "Escape") $lb.find(".cp-lb-close").trigger("click");
	});
	$lb.find(".cp-lb-container").on("click", (e) => e.stopPropagation());
}

// ── File chip helpers ─────────────────────────────────────────────────────────
function addFileChip($area, file, previewUrl = null) {
	const isImage = file.type.startsWith("image/");
	if (isImage) {
		const $chip = buildChip(`
			<div class="cp-chip-img-wrap"><img src="${previewUrl || ""}" class="cp-chip-img" alt=""></div>
			<div class="cp-chip-meta">
				<span class="cp-chip-name">${truncate(file.name, 16)}</span>
				<span class="cp-chip-size">${formatBytes(file.size)}</span>
			</div>`);
		$area.append($chip);
		if (!previewUrl) {
			const r = new FileReader();
			r.onload = (e) => $chip.find(".cp-chip-img").attr("src", e.target.result);
			r.readAsDataURL(file);
		}
	} else {
		$area.append(
			buildChip(`
			<div class="cp-chip-file-icon">${getFileEmoji(file)}</div>
			<div class="cp-chip-meta">
				<span class="cp-chip-name">${truncate(file.name, 20)}</span>
				<span class="cp-chip-size">${file.name.split(".").pop().toUpperCase()} · ${formatBytes(file.size)}</span>
			</div>`),
		);
	}
}
function buildChip(inner) {
	return $(
		`<div class="cp-chip">${inner}<button class="cp-chip-remove" title="Remove"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>`,
	);
}
function getFileEmoji(f) {
	if (f.type.includes("pdf")) return "📄";
	if (f.type.includes("text")) return "📝";
	if (f.type.includes("video")) return "🎬";
	if (f.type.includes("audio")) return "🎵";
	if (f.type.includes("zip") || f.type.includes("rar")) return "🗜️";
	return "📎";
}

// ── Mic ───────────────────────────────────────────────────────────────────────
function bindMic($mic, $input, id) {
	const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
	if (!SR) {
		$mic.css({ opacity: 0.4, cursor: "not-allowed" });
		return;
	}
	const LANGS = [
		{ code: "en-IN", label: "EN" },
		{ code: "hi-IN", label: "HI" },
	];
	let langIdx = 0,
		listening = false;
	const $lt = $(`<button class="cp-lang-toggle">EN</button>`).insertBefore($mic);
	$lt.on("click", (e) => {
		e.stopPropagation();
		if (listening) recognition.stop();
		langIdx = (langIdx + 1) % 2;
		recognition.lang = LANGS[langIdx].code;
		$lt.text(LANGS[langIdx].label);
		frappe.show_alert({ message: `🎙 ${LANGS[langIdx].label}`, indicator: "blue" }, 2);
	});
	const recognition = new SR();
	recognition.continuous = false;
	recognition.lang = LANGS[0].code;
	recognition.interimResults = true;
	$mic.on("click", () => (listening ? recognition.stop() : recognition.start()));
	recognition.onstart = () => {
		listening = true;
		$mic.addClass("cp-mic-active");
		$mic.find(".cp-mic-icon").hide();
		$mic.find(".cp-voice-bars").removeClass("cp-voice-bars-hidden");
		frappe.show_alert(
			{ message: `🎙 Listening (${LANGS[langIdx].label})…`, indicator: "blue" },
			60,
		);
	};
	recognition.onresult = (e) => {
		$input
			.val(
				Array.from(e.results)
					.map((r) => r[0].transcript)
					.join(""),
			)
			.trigger("input");
	};
	recognition.onend = () => {
		listening = false;
		$mic.removeClass("cp-mic-active");
		$mic.find(".cp-mic-icon").show();
		$mic.find(".cp-voice-bars").addClass("cp-voice-bars-hidden");
		frappe.hide_alert?.();
	};
	recognition.onerror = (e) => {
		frappe.show_alert({ message: `Mic: ${e.error}`, indicator: "red" }, 3);
		recognition.onend();
	};
}

// ── Send Message ──────────────────────────────────────────────────────────────
function sendMessage($input, $thread, $attachArea, $greeting, id, wrapper) {
	const query = $input.val().trim();
	const $chips = $attachArea.find(".cp-chip");
	if (!query && !$chips.length) return;
	$greeting.hide();

	const $userBubble = $(`<div class="cp-bubble cp-bubble-user"></div>`);
	if ($chips.length) {
		const $f = $(`<div class="cp-bubble-files"></div>`);
		$chips.clone().appendTo($f);
		$userBubble.append($f);
		$attachArea.empty();
	}
	if (query) {
		$userBubble.append(`<div class="cp-bubble-text">${frappe.utils.escape_html(query)}</div>`);
	}
	$thread.append($userBubble);
	$input.val("").css("height", "auto");

	// Show typing indicator
	const $ai = $(
		`<div class="cp-bubble cp-bubble-ai"><div class="cp-bubble-ai-header"><span class="cp-response-asterisk">✳</span> Claude</div><div class="cp-bubble-body"><span class="cp-typing-dot"></span><span class="cp-typing-dot"></span><span class="cp-typing-dot"></span></div></div>`,
	);
	$thread.append($ai);
	scrollToBottom($thread);

	// ── Save/create chat in DB ────────────────────────────────────────────────
	const saveToDb = (aiResponse) => {
		if (_activeChatName) {
			// Append both messages to existing chat
			cpCall("cp_chat.cp_chat.save_message", {
				chat_name: _activeChatName,
				role: "user",
				content: query,
			})
				.then(() =>
					cpCall("cp_chat.cp_chat.save_message", {
						chat_name: _activeChatName,
						role: "assistant",
						content: aiResponse,
					}),
				)
				.then(() => refreshSidebar(wrapper));
		} else {
			// Create new chat with first message as title
			cpCall("cp_chat.cp_chat.create_chat", { title: query.slice(0, 80) })
				.then((chat) => {
					_activeChatName = chat.name;
					return cpCall("cp_chat.cp_chat.save_message", {
						chat_name: chat.name,
						role: "user",
						content: query,
					});
				})
				.then(() =>
					cpCall("cp_chat.cp_chat.save_message", {
						chat_name: _activeChatName,
						role: "assistant",
						content: aiResponse,
					}),
				)
				.then(() => refreshSidebar(wrapper));
		}
	};

	// Simulate AI response (replace with real AI call)
	const aiResponse = `Response for: "${query}"`;
	setTimeout(() => {
		$ai.find(".cp-bubble-body").html(frappe.utils.escape_html(aiResponse));
		scrollToBottom($thread);
		saveToDb(aiResponse);
	}, 1200);
}

function scrollToBottom($thread) {
	const el = $thread[0];
	if (el) el.scrollTop = el.scrollHeight;
}

// ── Utils ─────────────────────────────────────────────────────────────────────
function getGreeting() {
	const h = new Date().getHours();
	return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
function formatBytes(b) {
	if (b < 1024) return b + " B";
	if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
	return (b / 1048576).toFixed(1) + " MB";
}
function truncate(s, n) {
	return s.length > n ? s.slice(0, n) + "…" : s;
}
function _relativeTime(d) {
	if (!d) return "";
	const m = Math.floor((Date.now() - new Date(d)) / 60000);
	if (m < 1) return "just now";
	if (m < 60) return m + "m ago";
	const h = Math.floor(m / 60);
	return h < 24 ? h + "h ago" : Math.floor(h / 24) + "d ago";
}
