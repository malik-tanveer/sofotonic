import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, isFirebaseConfigured, storage } from "./firebase";
import { BRAND, PROJECTS, SERVICES } from "../data/siteData";
import type {
  AdminActivityRecord,
  FooterSettings,
  InquiryRecord,
  ProjectRecord,
  ServiceRecord,
} from "../types/cms";

export const DEFAULT_FOOTER_SETTINGS: FooterSettings = {
  logoUrl: "/logo.png",
  brandDescription: BRAND.footerDescription,
  copyrightText: "© 2026 Sofotonic. All rights reserved.",
  email: BRAND.email,
  phone: BRAND.phone,
  whatsappUrl: BRAND.whatsappHref,
  location: BRAND.location,
  navLinks: [
    { id: "nav-home", label: "Home", url: "/", enabled: true },
    { id: "nav-about", label: "About", url: "/about", enabled: true },
    { id: "nav-projects", label: "Projects", url: "/projects", enabled: true },
    { id: "nav-services", label: "Services", url: "/services", enabled: true },
    { id: "nav-contact", label: "Contact", url: "/contact", enabled: true },
    { id: "nav-help", label: "Help", url: "/help", enabled: true },
  ],
  socialLinks: [
    {
      id: "soc-github",
      label: "GitHub",
      url: "https://github.com/malaik-tanveer",
      enabled: true,
      external: true,
    },
    {
      id: "soc-linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/",
      enabled: true,
      external: true,
    },
    {
      id: "soc-portfolio",
      label: "Portfolio",
      url: "https://tanveer-49ddc.web.app/",
      enabled: true,
      external: true,
    },
  ],
  legalLinks: [
    { id: "leg-privacy", label: "Privacy Policy", url: "/privacy-policy", enabled: true },
    {
      id: "leg-terms",
      label: "Terms & Conditions",
      url: "/terms-and-conditions",
      enabled: true,
    },
    { id: "leg-cookies", label: "Cookie Policy", url: "/cookie-policy", enabled: true },
    { id: "leg-disclaimer", label: "Disclaimer", url: "/disclaimer", enabled: true },
  ],
};

export const DEFAULT_PROJECTS: ProjectRecord[] = PROJECTS.map((p, index) => ({
  id: p.slug,
  slug: p.slug,
  name: p.name,
  category: p.category,
  tagline: p.tagline,
  shortDesc: p.shortDesc,
  overview: p.overview,
  purpose: p.purpose,
  keyFeatures: p.keyFeatures,
  techStack: p.techStack,
  audience: p.audience,
  highlights: p.highlights,
  statusLabel: p.statusLabel,
  logoUrl: "/logo.png",
  coverImageUrl: "",
  screenshots: [],
  liveUrl: p.liveUrl || "",
  githubUrl: "",
  published: true,
  featured: true,
  displayOrder: index + 1,
}));

export const DEFAULT_SERVICES: ServiceRecord[] = SERVICES.map((s, index) => ({
  id: s.slug,
  slug: s.slug,
  title: s.title,
  shortTitle: s.shortTitle,
  tagline: s.tagline,
  shortDesc: s.shortDesc,
  description: s.description,
  iconName: s.iconName,
  imageUrl: "",
  highlights: s.highlights,
  features: s.features,
  benefits: s.benefits,
  process: s.process,
  faqs: s.faqs,
  relatedSlugs: s.relatedSlugs,
  published: true,
  displayOrder: index + 1,
}));

function nowIso(): string {
  return new Date().toISOString();
}

export async function logAdminActivity(
  action: string,
  target: string,
  category: AdminActivityRecord["category"]
): Promise<void> {
  if (!db) return;
  try {
    await addDoc(collection(db, "adminActivity"), {
      action,
      target,
      category,
      createdAt: nowIso(),
    });
  } catch {
    // Non-blocking audit log
  }
}

export async function fetchAdminActivity(
  maxItems = 12
): Promise<AdminActivityRecord[]> {
  if (!db) return [];
  const q = query(
    collection(db, "adminActivity"),
    orderBy("createdAt", "desc"),
    limit(maxItems)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<AdminActivityRecord, "id">),
  }));
}

// ==================== PUBLIC FETCHERS ====================

export async function fetchPublishedProjects(): Promise<ProjectRecord[]> {
  if (!db || !isFirebaseConfigured) return DEFAULT_PROJECTS;
  try {
    const q = query(
      collection(db, "projects"),
      where("published", "==", true)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_PROJECTS;
    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ProjectRecord, "id">),
    }));
    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function fetchProjectBySlug(
  slug: string
): Promise<ProjectRecord | null> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
  try {
    const q = query(
      collection(db, "projects"),
      where("slug", "==", slug),
      where("published", "==", true),
      limit(1)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const d = snap.docs[0];
      return { id: d.id, ...(d.data() as Omit<ProjectRecord, "id">) };
    }
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  } catch {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function fetchPublishedServices(): Promise<ServiceRecord[]> {
  if (!db || !isFirebaseConfigured) return DEFAULT_SERVICES;
  try {
    const q = query(
      collection(db, "services"),
      where("published", "==", true)
    );
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SERVICES;
    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ServiceRecord, "id">),
    }));
    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function fetchServiceBySlug(
  slug: string
): Promise<ServiceRecord | null> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }
  try {
    const q = query(
      collection(db, "services"),
      where("slug", "==", slug),
      where("published", "==", true),
      limit(1)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const d = snap.docs[0];
      return { id: d.id, ...(d.data() as Omit<ServiceRecord, "id">) };
    }
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  } catch {
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }
}

export async function fetchFooterSettings(): Promise<FooterSettings> {
  if (!db || !isFirebaseConfigured) return DEFAULT_FOOTER_SETTINGS;
  try {
    const refDoc = doc(db, "footerSettings", "main");
    const snap = await getDoc(refDoc);
    if (!snap.exists()) return DEFAULT_FOOTER_SETTINGS;
    return {
      ...DEFAULT_FOOTER_SETTINGS,
      ...(snap.data() as Partial<FooterSettings>),
    };
  } catch {
    return DEFAULT_FOOTER_SETTINGS;
  }
}

// ==================== PUBLIC INQUIRY SUBMISSION ====================

export async function submitInquiry(payload: {
  fullName: string;
  email: string;
  phone?: string;
  projectName?: string;
  budget?: string;
  details: string;
}): Promise<string> {
  if (!db || !isFirebaseConfigured) {
    throw new Error(
      "Firebase is not configured yet. Please add your VITE_FIREBASE_* keys to .env."
    );
  }
  const timestamp = nowIso();
  const docRef = await addDoc(collection(db, "inquiries"), {
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone?.trim() || "",
    projectName: payload.projectName?.trim() || "",
    budget: payload.budget?.trim() || "",
    details: payload.details.trim(),
    status: "New",
    isRead: false,
    adminNotes: "",
    createdAt: timestamp,
    updatedAt: timestamp,
  });
  return docRef.id;
}

// ==================== ADMIN SEEDING & MIGRATION ====================

export async function ensureInitialDataSeeded(): Promise<{
  projectsSeeded: number;
  servicesSeeded: number;
  footerSeeded: boolean;
}> {
  if (!db) throw new Error("Firestore is not initialized.");

  let projectsSeeded = 0;
  let servicesSeeded = 0;
  let footerSeeded = false;

  const existingProjects = await getDocs(collection(db, "projects"));
  if (existingProjects.empty) {
    for (const proj of DEFAULT_PROJECTS) {
      await setDoc(doc(db, "projects", proj.id), {
        ...proj,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      });
      projectsSeeded += 1;
    }
  }

  const existingServices = await getDocs(collection(db, "services"));
  if (existingServices.empty) {
    for (const srv of DEFAULT_SERVICES) {
      await setDoc(doc(db, "services", srv.id), {
        ...srv,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      });
      servicesSeeded += 1;
    }
  }

  const footerDoc = await getDoc(doc(db, "footerSettings", "main"));
  if (!footerDoc.exists()) {
    await setDoc(doc(db, "footerSettings", "main"), {
      ...DEFAULT_FOOTER_SETTINGS,
      updatedAt: nowIso(),
    });
    footerSeeded = true;
  }

  if (projectsSeeded || servicesSeeded || footerSeeded) {
    await logAdminActivity(
      "Migrated initial studio data",
      `${projectsSeeded} projects, ${servicesSeeded} services`,
      "project"
    );
  }

  return { projectsSeeded, servicesSeeded, footerSeeded };
}

// ==================== ADMIN PROJECTS CRUD ====================

export async function fetchAllProjectsAdmin(): Promise<ProjectRecord[]> {
  if (!db) throw new Error("Firestore is not initialized.");
  const snap = await getDocs(collection(db, "projects"));
  const list = snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ProjectRecord, "id">),
  }));
  return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
}

export async function fetchProjectByIdAdmin(
  id: string
): Promise<ProjectRecord | null> {
  if (!db) throw new Error("Firestore is not initialized.");
  const snap = await getDoc(doc(db, "projects", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<ProjectRecord, "id">) };
}

export async function saveProjectAdmin(
  project: Omit<ProjectRecord, "id"> & { id?: string }
): Promise<string> {
  if (!db) throw new Error("Firestore is not initialized.");
  const docId = project.id || project.slug;
  const isNew = !project.id;
  await setDoc(
    doc(db, "projects", docId),
    {
      ...project,
      id: docId,
      createdAt: project.createdAt || nowIso(),
      updatedAt: nowIso(),
    },
    { merge: true }
  );
  await logAdminActivity(
    isNew ? "Created project" : "Updated project",
    project.name,
    "project"
  );
  return docId;
}

export async function deleteProjectAdmin(
  id: string,
  name: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not initialized.");
  await deleteDoc(doc(db, "projects", id));
  await logAdminActivity("Deleted project", name, "project");
}

// ==================== ADMIN SERVICES CRUD ====================

export async function fetchAllServicesAdmin(): Promise<ServiceRecord[]> {
  if (!db) throw new Error("Firestore is not initialized.");
  const snap = await getDocs(collection(db, "services"));
  const list = snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ServiceRecord, "id">),
  }));
  return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
}

export async function fetchServiceByIdAdmin(
  id: string
): Promise<ServiceRecord | null> {
  if (!db) throw new Error("Firestore is not initialized.");
  const snap = await getDoc(doc(db, "services", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<ServiceRecord, "id">) };
}

export async function saveServiceAdmin(
  service: Omit<ServiceRecord, "id"> & { id?: string }
): Promise<string> {
  if (!db) throw new Error("Firestore is not initialized.");
  const docId = service.id || service.slug;
  const isNew = !service.id;
  await setDoc(
    doc(db, "services", docId),
    {
      ...service,
      id: docId,
      createdAt: service.createdAt || nowIso(),
      updatedAt: nowIso(),
    },
    { merge: true }
  );
  await logAdminActivity(
    isNew ? "Created service" : "Updated service",
    service.title,
    "service"
  );
  return docId;
}

export async function deleteServiceAdmin(
  id: string,
  title: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not initialized.");
  await deleteDoc(doc(db, "services", id));
  await logAdminActivity("Deleted service", title, "service");
}

// ==================== ADMIN INQUIRIES ====================

export async function fetchAllInquiriesAdmin(): Promise<InquiryRecord[]> {
  if (!db) throw new Error("Firestore is not initialized.");
  const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<InquiryRecord, "id">),
  }));
}

export async function updateInquiryAdmin(
  id: string,
  patch: Partial<Pick<InquiryRecord, "status" | "isRead" | "adminNotes">>,
  clientName?: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not initialized.");
  await updateDoc(doc(db, "inquiries", id), {
    ...patch,
    updatedAt: nowIso(),
  });
  if (patch.status && clientName) {
    await logAdminActivity(
      `Updated inquiry status to ${patch.status}`,
      clientName,
      "inquiry"
    );
  }
}

export async function deleteInquiryAdmin(
  id: string,
  clientName: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not initialized.");
  await deleteDoc(doc(db, "inquiries", id));
  await logAdminActivity("Deleted inquiry", clientName, "inquiry");
}

// ==================== ADMIN FOOTER SETTINGS ====================

export async function saveFooterSettingsAdmin(
  settings: FooterSettings
): Promise<void> {
  if (!db) throw new Error("Firestore is not initialized.");
  await setDoc(doc(db, "footerSettings", "main"), {
    ...settings,
    updatedAt: nowIso(),
  });
  await logAdminActivity("Updated footer settings", "Global Footer", "footer");
}

// ==================== FIREBASE STORAGE IMAGE UPLOAD ====================

export async function uploadAdminImage(
  file: File,
  folder: "projects" | "services" | "branding"
): Promise<string> {
  if (!storage) {
    throw new Error(
      "Firebase Storage is not configured. Please check VITE_FIREBASE_STORAGE_BUCKET in .env."
    );
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be smaller than 5 MB.");
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const storageRef = ref(storage, `${folder}/${Date.now()}-${safeName}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
