
"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import TombolKirim from "@/components/TombolKirim";

export default function FormProyek({ aksi, proyek, teksTombol }) {
    const [state, formAction] = useActionState(aksi, { proyek });

    return (
        <form action={formAction} className="space-y-4">
            <input
                type="hidden"
                name="id"
                value={proyek?.id ?? ""}
            />

            <div className="space-y-2">
                <Label htmlFor="judul">Judul</Label>
                <Input
                    id="judul"
                    name="judul"
                    defaultValue={state.proyek.judul}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                    id="slug"
                    name="slug"
                    defaultValue={state.proyek.slug}
                    placeholder="buku-tamu"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="kategori">Kategori</Label>
                <Input
                    id="kategori"
                    name="kategori"
                    defaultValue={state.proyek.kategori}
                    placeholder="HTML, CSS, JavaScript, atau Next.js"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="minggu">Minggu</Label>
                <Input
                    id="minggu"
                    name="minggu"
                    defaultValue={state.proyek.minggu}
                    placeholder="Minggu 15"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="deskripsi">Deskripsi</Label>
                <Textarea
                    id="deskripsi"
                    name="deskripsi"
                    rows={2}
                    defaultValue={state.proyek.deskripsi}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="fitur">Fitur</Label>
                <Textarea
                    id="fitur"
                    name="fitur"
                    rows={3}
                    defaultValue={
                    Array.isArray(state.proyek.fitur)
                    ? state.proyek.fitur.join("\n")
                    : state.proyek.fitur || ""
                    }
                    placeholder="Satu fitur per baris"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="gambar_url">Alamat Gambar</Label>
                <Input
                    id="gambar_url"
                    name="gambar_url"
                    defaultValue={state.proyek.gambar_url}
                    placeholder="/proyek/proyek-buku-tamu.png"
                />
            </div>

            {state.error && (
                <p className="text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <TombolKirim teks={teksTombol} />
        </form>
    );
}
