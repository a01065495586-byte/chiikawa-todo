export type CharacterStatus = 'draft' | 'approved' | 'archived';
export type AssetType = 'default' | 'happy' | 'sad' | 'thumbnail';

export interface Profile {
  id: string;
  nickname: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Character {
  id: string;
  name: string;
  description: string | null;
  status: CharacterStatus;
  version: number;
  created_at: string;
}

export interface CharacterAsset {
  id: string;
  character_id: string;
  asset_type: AssetType;
  storage_path: string;
  ai_tool_name: string;
  prompt_log: string;
  human_edit_note: string | null;
  copyright_checked: boolean;
  created_at: string;
}
