import { supabase } from './supabaseClient';

export const saveSongMetadata = async (songData) => {
  const { data, error } = await supabase
    .from('songs')
    .insert([songData]);

  if (error) {
    console.error('Insert song metadata error:', error.message);
    return null;
  }

  return data[0];
};

export const getAllSongs = async () => {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fetch songs error:', error.message);
    return [];
  }

  return data;
};
