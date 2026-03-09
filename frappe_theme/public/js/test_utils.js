// Copyright (c) 2024, Suvaidyam and contributors
// For license information, please see license.txt

// ── frappe.theme_utils ───────────────────────────────────────────────────────
// Shared utility functions — available globally across all doctypes
// Loaded via hooks.py → app_include_js

frappe.theme_utils = {
	/**
	 * Render a Jinja template into a field wrapper
	 * @param {jQuery} wrapper  - frm.fields_dict.fieldname.$wrapper
	 * @param {string} template - template filename (without .html)
	 * @param {object} data     - variables passed into the template
	 */
	render(wrapper, template, data = {}) {
		if (!wrapper) return;
		const html = frappe.render_template(template, data);
		$(wrapper).html(html);
	},

	/**
	 * Safely get a field's jQuery wrapper
	 * Returns null if field doesn't exist (no error thrown)
	 */
	get_wrapper(frm, fieldname) {
		return frm.fields_dict[fieldname]?.$wrapper || null;
	},

	/**
	 * Open a new doc with optional default values
	 */
	new_doc(doctype, defaults = {}) {
		frappe.new_doc(doctype, defaults);
	},

	/**
	 * Show a confirm dialog then run callback
	 */
	confirm(message, callback) {
		frappe.confirm(message, callback);
	},
};
