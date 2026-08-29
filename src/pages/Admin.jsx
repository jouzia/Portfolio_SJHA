import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Check, FileBadge, FolderKanban, ImagePlus, LogOut, Pencil,
  Plus, Save, Trash2, Upload, X
} from "lucide-react";
import { supabase } from "../lib";
import { projects as starterProjects, certifications as starterCertificates } from "../data";

const EMPTY = {
  projects: { title: "", description: "", category: "", tags: "", live_url: "", github_url: "", image_url: "", is_featured: false, published: true },
  certificates: { title: "", issuer: "", date: "", category: "AI", description: "", pdf_url: "", image_url: "", published: true },
};

const TABLES = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "certificates", label: "Certificates", icon: FileBadge },
];

function fileName(file) {
  return file?.name?.replace(/[^a-zA-Z0-9._-]+/g, "-").toLowerCase() || "asset";
}

export default function Admin() {
  const nav = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("projects");
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY.projects);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadItems();
  }, [session, tab]);

  async function loadItems() {
    const { data, error } = await supabase.from(tab).select("*").order("created_at", { ascending: false });
    if (error) setNotice(error.message); else setItems(data || []);
  }

  async function login(e) {
    e.preventDefault(); setNotice("");
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: fd.get("email"), password: fd.get("password") });
    if (error) setNotice(error.message);
  }

  function startNew() { setEditing("new"); setForm({ ...EMPTY[tab] }); setNotice(""); }
  function startEdit(item) {
    setEditing(item.id);
    setForm({
      ...EMPTY[tab], ...item,
      tags: Array.isArray(item.tags) ? item.tags.join(", ") : (item.tags || ""),
      date: item.date || "",
    });
    setNotice("");
  }

  function setField(key, value) { setForm((f) => ({ ...f, [key]: value })); }

  async function uploadImage(file) {
    if (!file) return;
    setBusy(true); setNotice("");
    const path = `${tab}/${Date.now()}-${fileName(file)}`;
    const { error } = await supabase.storage.from("portfolio-assets").upload(path, file, { upsert: false, contentType: file.type || undefined });
    if (error) { setNotice(error.message); setBusy(false); return; }
    const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(path);
    setField("image_url", data.publicUrl);
    setNotice("Image uploaded. Save the item to keep it.");
    setBusy(false);
  }

  async function save() {
    setBusy(true); setNotice("");
    const payload = tab === "projects"
      ? { title: form.title.trim(), description: form.description.trim(), category: form.category.trim(), tags: form.tags.split(",").map(s => s.trim()).filter(Boolean), live_url: form.live_url.trim() || null, github_url: form.github_url.trim() || null, image_url: form.image_url.trim() || null, is_featured: !!form.is_featured, published: !!form.published }
      : { title: form.title.trim(), issuer: form.issuer.trim(), date: form.date || null, category: form.category.trim() || "Professional", description: form.description.trim() || null, pdf_url: form.pdf_url.trim(), image_url: form.image_url.trim() || null, published: !!form.published };
    if (!payload.title) { setNotice("Title is required."); setBusy(false); return; }
    if (tab === "certificates" && !payload.pdf_url) { setNotice("Certificate URL is required."); setBusy(false); return; }
    const query = editing === "new" ? supabase.from(tab).insert(payload) : supabase.from(tab).update(payload).eq("id", editing);
    const { error } = await query;
    if (error) setNotice(error.message);
    else { setNotice("Saved successfully."); setEditing(null); await loadItems(); }
    setBusy(false);
  }

  async function remove(item) {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    setBusy(true);
    const { error } = await supabase.from(tab).delete().eq("id", item.id);
    if (error) setNotice(error.message); else { setNotice("Deleted."); await loadItems(); }
    setBusy(false);
  }

  async function seedCurrentContent() {
    if (!window.confirm("Import the current portfolio content into Supabase? Existing database records are not deleted.")) return;
    setBusy(true); setNotice("");
    const projectRows = starterProjects.map((x, i) => ({ title: x.title, slug: x.id, description: x.description, category: x.category, tags: x.tags, live_url: x.live, github_url: x.github, is_featured: i < 4, published: true }));
    const certRows = starterCertificates.map(x => ({ title: x.title, issuer: x.issuer, date: x.date ? `${x.date}-01` : null, category: x.category, description: x.description || null, pdf_url: x.url, image_url: x.image || null, published: true }));
    const [pr, cr] = await Promise.all([supabase.from("projects").upsert(projectRows, { onConflict: "slug", ignoreDuplicates: true }), supabase.from("certificates").insert(certRows)]);
    if (pr.error || cr.error) setNotice(pr.error?.message || cr.error?.message || "Import failed.");
    else { setNotice("Current portfolio content imported. You can now edit it here."); await loadItems(); }
    setBusy(false);
  }

  async function logout() { await supabase.auth.signOut(); nav("/admin"); }

  if (loading) return <div className="admin-center"><div className="admin-loading">Loading Content Studio…</div></div>;
  if (!supabase) return <div className="admin-center"><div className="admin-card"><div className="admin-mark">J.</div><span className="admin-eyebrow">CONTENT STUDIO</span><h1>Connect your portfolio database.</h1><p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env</code>, then run the SQL in <code>supabase-schema.sql</code>.</p><Link className="admin-back" to="/">← Back to portfolio</Link></div></div>;
  if (!session) return <div className="admin-center"><form className="admin-card login" onSubmit={login}><div className="admin-mark">J.</div><span className="admin-eyebrow">PRIVATE CONTENT STUDIO</span><h1>Welcome back.</h1><p>Sign in with the Supabase Auth account you use to manage your portfolio.</p><input name="email" type="email" placeholder="Admin email" required /><input name="password" type="password" placeholder="Password" required /><button className="admin-primary" type="submit">SIGN IN <ArrowLeft size={14} style={{ transform: "rotate(180deg)" }} /></button>{notice && <div className="admin-notice error">{notice}</div>}<Link className="admin-back" to="/">← Public portfolio</Link></form></div>;

  const current = editing !== null;
  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <div className="admin-brand"><strong>jouzia<span>.</span></strong><small>CONTENT STUDIO</small></div>
      <nav>{TABLES.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? "active" : ""} onClick={() => { setTab(id); setEditing(null); }}><Icon size={16} />{label}</button>)}</nav>
      <div className="admin-side-bottom"><Link to="/">← Public site</Link><button onClick={logout}><LogOut size={15} /> Sign out</button></div>
    </aside>

    <main className="admin-main">
      <header className="admin-header"><div><span className="admin-eyebrow">ADMIN / {tab.toUpperCase()}</span><h1>Manage your portfolio.</h1><p>Add, edit, publish, unpublish, delete — and upload the images that appear on the public site.</p></div><button className="admin-primary" onClick={startNew}><Plus size={16} /> ADD {tab === "projects" ? "PROJECT" : "CERTIFICATE"}</button></header>
      {notice && <div className="admin-notice">{notice}</div>}

      {current && <section className="admin-editor">
        <div className="editor-head"><div><span className="admin-eyebrow">{editing === "new" ? "NEW ITEM" : "EDIT ITEM"}</span><h2>{editing === "new" ? `Add ${tab === "projects" ? "a project" : "a certificate"}` : "Edit content"}</h2></div><button className="icon-button" onClick={() => setEditing(null)} aria-label="Close editor"><X size={18} /></button></div>
        <div className="editor-grid">
          <div className="editor-fields">
            <label>Title<input value={form.title} onChange={e => setField("title", e.target.value)} placeholder={tab === "projects" ? "Project name" : "Certificate title"} /></label>
            {tab === "certificates" ? <>
              <label>Issuer<input value={form.issuer} onChange={e => setField("issuer", e.target.value)} placeholder="Issuer / organization" /></label>
              <div className="two-fields"><label>Date<input type="date" value={form.date || ""} onChange={e => setField("date", e.target.value)} /></label><label>Category<input value={form.category} onChange={e => setField("category", e.target.value)} placeholder="AI / Data / Development" /></label></div>
              <label>Original credential URL<input value={form.pdf_url} onChange={e => setField("pdf_url", e.target.value)} placeholder="https://drive.google.com/..." /></label>
            </> : <>
              <div className="two-fields"><label>Category<input value={form.category} onChange={e => setField("category", e.target.value)} placeholder="AI / FRONTEND" /></label><label>Tags<input value={form.tags} onChange={e => setField("tags", e.target.value)} placeholder="React, AI, Python" /></label></div>
              <div className="two-fields"><label>Live URL<input value={form.live_url} onChange={e => setField("live_url", e.target.value)} placeholder="https://...vercel.app" /></label><label>GitHub URL<input value={form.github_url} onChange={e => setField("github_url", e.target.value)} placeholder="https://github.com/..." /></label></div>
            </>}
            <label>Description<textarea rows="6" value={form.description} onChange={e => setField("description", e.target.value)} placeholder="Short, recruiter-friendly description" /></label>
            <label>Image URL<input value={form.image_url} onChange={e => setField("image_url", e.target.value)} placeholder="Upload an image or paste a public image URL" /></label>
            <div className="editor-options"><label className="check"><input type="checkbox" checked={!!form.published} onChange={e => setField("published", e.target.checked)} /><span>Published on public portfolio</span></label>{tab === "projects" && <label className="check"><input type="checkbox" checked={!!form.is_featured} onChange={e => setField("is_featured", e.target.checked)} /><span>Featured project</span></label>}</div>
            <div className="editor-actions"><button className="admin-primary" onClick={save} disabled={busy}><Save size={15} /> {busy ? "SAVING…" : "SAVE CHANGES"}</button><button className="admin-secondary" onClick={() => setEditing(null)}>CANCEL</button></div>
          </div>
          <div className="upload-panel">
            <div className="upload-preview">{form.image_url ? <img src={form.image_url} alt="Selected content" /> : <div><ImagePlus size={28} /><span>No image yet</span></div>}</div>
            <label className="upload-button"><Upload size={15} /> UPLOAD IMAGE<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => uploadImage(e.target.files?.[0])} disabled={busy} /></label>
            <p>Recommended: JPG/PNG/WebP. Project previews look best at 16:10; certificates at 4:3 or document ratio.</p>
          </div>
        </div>
      </section>}

      <section className="admin-items"><div className="items-head"><div><span className="admin-eyebrow">LIBRARY</span><h2>{tab === "projects" ? "Selected work" : "Credential vault"}</h2></div><div className="items-head-actions"><span>{items.length} {items.length === 1 ? "item" : "items"}</span>{items.length === 0 && <button className="admin-secondary" onClick={seedCurrentContent} disabled={busy}>IMPORT CURRENT CONTENT</button>}</div></div>
        {items.length === 0 ? <div className="admin-empty"><ImagePlus size={25} /><p>No {tab} yet. Add your first one above.</p></div> : <div className="admin-list">{items.map(item => <article key={item.id} className="admin-item"><div className="admin-thumb">{item.image_url ? <img src={item.image_url} alt="" /> : <ImagePlus size={18} />}</div><div className="admin-item-copy"><div className="item-title-row"><b>{item.title}</b><span className={item.published ? "status live" : "status"}>{item.published ? "PUBLISHED" : "DRAFT"}</span></div><p>{tab === "projects" ? item.description : `${item.issuer}${item.category ? ` · ${item.category}` : ""}`}</p></div><div className="admin-item-actions"><button onClick={() => startEdit(item)} aria-label={`Edit ${item.title}`}><Pencil size={15} /></button><button className="danger" onClick={() => remove(item)} aria-label={`Delete ${item.title}`}><Trash2 size={15} /></button></div></article>)}</div>}
      </section>
    </main>
  </div>;
}
