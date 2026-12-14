"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase";

export async function kirimPesan(stateSebelum, formData) {
    const nama = formData.get("nama").trim();
    const pesan = formData.get("pesan").trim();

    if (nama === "" || pesan === "") {
        return { error: "Nama dan pesan wajib diisi.", nama, pesan };
}

    const { error } = await supabaseAdmin.from("buku_tamu").insert({ nama,
        pesan });
        
    if (error) {
return { error: `Pesan gagal disimpan: ${error.message}`, nama,
pesan };
}

    revalidatePath("/buku-tamu");
    return { berhasil: `Terima kasih, ${nama}! Pesanmu sudah
    tersimpan.` };
}

export async function kirimKontak(data) {
    const nama = data.nama.trim();
    const email = data.email.trim();
    const pesan = data.pesan.trim();

    if (nama === "") {
        return { error: "Nama wajib diisi." };
    }

    if (!email.includes("@")) {
        return { error: "Email harus memuat tanda @." };
    }

    if (pesan.length < 10) {
        return { error: "Pesan minimal 10 karakter." };
    }

    const { error } = await supabaseAdmin
        .from("messages")
        .insert({ nama, email, pesan });

    if (error) {
        return { error: `Pesan gagal dikirim: ${error.message}` };
    }

    revalidatePath("/");

    return { berhasil: "Pesanmu sudah terkirim." };
}