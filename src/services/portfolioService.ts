import { activitiesData } from '../data/activities';
import { documentationData } from '../data/documentation';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { ActivityItem, DocumentationItem } from '../types';

interface ActivityRow {
  id: string;
  title: string;
  category: ActivityItem['category'];
  date: string;
  location: string;
  short_description: string;
  full_description: string;
  highlights: string[] | null;
  image_url: string;
  participants_count: number;
}

interface DocumentationRow {
  id: string;
  title: string;
  category: DocumentationItem['category'];
  date: string;
  caption: string;
  image_url: string;
  aspect: DocumentationItem['aspect'] | null;
}

function mapActivityRow(row: ActivityRow): ActivityItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    date: row.date,
    location: row.location,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    highlights: row.highlights ?? [],
    image: row.image_url,
    participantsCount: row.participants_count,
  };
}

function mapDocumentationRow(row: DocumentationRow): DocumentationItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    date: row.date,
    caption: row.caption,
    image: row.image_url,
    aspect: row.aspect ?? 'landscape',
  };
}

export async function fetchPublicActivities(): Promise<ActivityItem[]> {
  if (!isSupabaseConfigured || !supabase) return activitiesData;

  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) {
    return activitiesData;
  }

  return (data as ActivityRow[]).map(mapActivityRow);
}

export async function fetchPublicDocumentation(): Promise<DocumentationItem[]> {
  if (!isSupabaseConfigured || !supabase) return documentationData;

  const { data, error } = await supabase
    .from('documentation')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) {
    return documentationData;
  }

  return (data as DocumentationRow[]).map(mapDocumentationRow);
}

export async function fetchAdminActivities(): Promise<ActivityItem[]> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return ((data ?? []) as ActivityRow[]).map(mapActivityRow);
}

export async function fetchAdminDocumentation(): Promise<DocumentationItem[]> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('documentation')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return ((data ?? []) as DocumentationRow[]).map(mapDocumentationRow);
}

export async function uploadMediaFile(
  file: File,
  folder: 'activities' | 'documentation',
): Promise<string> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from('magang-media')
    .upload(filePath, file, { cacheControl: '3600', upsert: false });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('magang-media').getPublicUrl(filePath);
  return data.publicUrl;
}

export async function createActivity(payload: Omit<ActivityItem, 'id'>): Promise<ActivityItem> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('activities')
    .insert({
      title: payload.title,
      category: payload.category,
      date: payload.date,
      location: payload.location,
      short_description: payload.shortDescription,
      full_description: payload.fullDescription,
      highlights: payload.highlights,
      image_url: payload.image,
      participants_count: payload.participantsCount,
    })
    .select('*')
    .single();

  if (error) throw error;
  return mapActivityRow(data as ActivityRow);
}

export async function deleteActivity(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');
  const { error } = await supabase.from('activities').delete().eq('id', id);
  if (error) throw error;
}

export async function updateActivity(
  id: string,
  payload: Omit<ActivityItem, 'id'>,
): Promise<ActivityItem> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('activities')
    .update({
      title: payload.title,
      category: payload.category,
      date: payload.date,
      location: payload.location,
      short_description: payload.shortDescription,
      full_description: payload.fullDescription,
      highlights: payload.highlights,
      image_url: payload.image,
      participants_count: payload.participantsCount,
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;
  return mapActivityRow(data as ActivityRow);
}

export async function createDocumentation(
  payload: Omit<DocumentationItem, 'id'>,
): Promise<DocumentationItem> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('documentation')
    .insert({
      title: payload.title,
      category: payload.category,
      date: payload.date,
      caption: payload.caption,
      image_url: payload.image,
      aspect: payload.aspect ?? 'landscape',
    })
    .select('*')
    .single();

  if (error) throw error;
  return mapDocumentationRow(data as DocumentationRow);
}

export async function updateDocumentation(
  id: string,
  payload: Omit<DocumentationItem, 'id'>,
): Promise<DocumentationItem> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

  const { data, error } = await supabase
    .from('documentation')
    .update({
      title: payload.title,
      category: payload.category,
      date: payload.date,
      caption: payload.caption,
      image_url: payload.image,
      aspect: payload.aspect ?? 'landscape',
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;
  return mapDocumentationRow(data as DocumentationRow);
}

export async function deleteDocumentation(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.');
  const { error } = await supabase.from('documentation').delete().eq('id', id);
  if (error) throw error;
}
