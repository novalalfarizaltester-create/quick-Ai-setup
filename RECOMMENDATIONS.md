# RECOMMENDATIONS.md - Saran & Edge Case Handling untuk Vibes Coding

Dokumen ini berisi kumpulan saran teknis, mitigasi edge case, dan tips eksekusi agar proses pengembangan platform Quick-Setup AI Learning Platform menggunakan AI Assistant (Hermes Agent / Cursor / Windsurf) berjalan lancar tanpa error fatal.





## 1. Mitigasi Database & Auth Trigger (Edge Cases Utama)

### A. Automatic Profile Creation Trigger

Di schema.sql, tabel profiles terhubung ke auth.users(id). Namun, tanpa trigger di Supabase, saat pengguna baru melakukan sign up, baris di profiles tidak akan tercipta secara otomatis.



Saran Solusi (Tambahkan di Supabase SQL Editor):



CREATE OR REPLACE FUNCTION public.handle_new_user()



RETURNS TRIGGER AS $$



BEGIN



  INSERT INTO public.profiles (id, full_name, avatar_url)



  VALUES (



    NEW.id,



    NEW.raw_user_meta_data->>'full_name',



    NEW.raw_user_meta_data->>'avatar_url'



  );



  RETURN NEW;



END;



$$ LANGUAGE plpgsql SECURITY DEFINER;



CREATE TRIGGER on_auth_user_created



  AFTER INSERT ON auth.users



  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

### B. Admin Role Distinction

Untuk membedakan hak akses Student dan Admin:



Tambahkan kolom role TEXT DEFAULT 'USER' pada tabel profiles.

Gunakan RLS Policy atau Server Action Guard (assertAdmin) yang memeriksa nilai profiles.role = 'ADMIN'.





## 2. Praktik Terbaik Workflow "Vibes Coding"

One Task at a Time:



Jangan pernah meminta AI mengerjakan 1 Sprint sekaligus.

Eksekusi secara ketat per ID Task (misal: jalankan TASK-1.1, uji build, commit Git, lalu lanjut ke TASK-1.2).



Gunakan Type Safety Sejak Awal:



Jalankan npx supabase gen types typescript --project-id <your-project-id> > types/supabase.ts setelah skema database dibuat agar TypeScript secara otomatis mengetahui bentuk tabel Supabase kamu.



Gunakan Middleware Session Refresh:



Pastikan @supabase/ssr dipanggil di middleware.ts untuk menyegarkan cookie Auth pada setiap navigasi route server.





## 3. Strategi Pengujian (QA) & Skalabilitas 3 Bulan

Pilot User Testing (UAT):

Pada Sprint 5, lakukan pengujian langsung ke 3–5 pengguna (teman sekelas/dosen) untuk mencoba fitur Copy-to-Clipboard dan tracking progress.

Content Management:

Untuk MVP 3 bulan, buat 5–10 panduan setup AI tools populer (seperti Ollama, vLLM, Cursor, LangChain, Automatic1111).