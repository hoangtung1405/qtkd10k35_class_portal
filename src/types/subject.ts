export interface Subject {
  subject_code: string;
  subject_name: string;
  lecturer: string;
  room: string;
  schedule: string;
  study_material_folder_url: string;
  exam_material_folder_url: string;
  notes?: string;
  end_date?: string;
}