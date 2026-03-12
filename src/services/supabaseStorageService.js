import { supabase } from './supabaseClient';

export const uploadSong = async (file, userId) => {
  if (!file || !userId) return null;

  const fileName = `${Date.now()}_${file.name}`;
  const filePath = `${userId}/${fileName}`;

  const { data, error } = await supabase.storage
    .from('songs') // your private bucket
    .upload(filePath, file, { cacheControl: '3600', upsert: false });

  if (error) {
    console.error('Upload error:', error.message);
    return null;
  }

  const { data: signedData, error: urlError } = await supabase.storage
    .from('songs')
    .createSignedUrl(filePath, 3600); // 1 hour valid URL

  if (urlError) {
    console.error('Signed URL error:', urlError.message);
    return null;
  }

  return signedData.signedUrl;
};
