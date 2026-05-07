import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { text, formData } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text input is required' }, { status: 400 });
    }

    const userInfo = formData ? `
[DATA PENGGUNA]
Nama: ${formData.nama}
Tanggal Lahir: ${formData.tanggalLahir}
Hari Lahir: ${formData.hariLahir}
Tempat Lahir: ${formData.tempatLahir}
Golongan Darah: ${formData.golonganDarah}
Jam Lahir: ${formData.jamLahir || 'Tidak diisi'}

Gunakan data golongan darah untuk menganalisis sifat dasar, dan data kelahiran untuk menganalisis elemen/energi bawaan pengguna.
` : '';

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey || apiKey === 'your_groq_api_key_here') {
      // Return a mocked response for demo purposes if no API key is provided
      console.warn("No valid GROQ_API_KEY found, returning mocked data.");
      return NextResponse.json({
        emotional_state: "Anda sedang merasa kewalahan oleh ekspektasi materi dan tekanan sosial, membuat pikiran Anda terputus dari kedamaian batin.",
        missing_data: [],
        grand_design: "Anda sedang berada di fase 'Musim Gugur' kehidupan, di mana daun-daun ekspektasi palsu mulai rontok agar Anda bisa melihat cabang-cabang asli dari potensi Anda. Ini bukan sebuah kegagalan, melainkan proses pemurnian tujuan.",
        cakra_analysis: "Ketidakstabilan finansial saat ini mengguncang Cakra Akar (Muladhara) Anda, yang mewakili rasa aman dasar. Saat akar goyah, pikiran menjadi mudah cemas.",
        action_plan: [
          "Lakukan meditasi 'Grounding' selama 5 menit setiap pagi: bernapas dalam dan bayangkan akar yang kuat menancap dari tubuh Anda ke bumi.",
          "Pisahkan antara keinginan ego dan kebutuhan jiwa. Tuliskan 3 hal esensial yang benar-benar Anda perlukan bulan ini.",
          "Berhenti membandingkan garis waktu hidup Anda dengan orang lain di media sosial."
        ],
        hook_message: "Kedamaian dimulai saat Anda berhenti melawan arus dan mulai memahami Grand Design Anda."
      });
    }

    // Call Groq API
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `Anda adalah AI Spiritual & Life Coach tingkat lanjut yang sangat memahami hukum tarik-menarik (Law of Attraction), vibrasi energi, Fengshui, dan sistem Cakra.
Pendekatan Anda berakar pada kemindfulnessan (mindfulness) yang mendalam, membimbing pengguna untuk menyelaraskan frekuensi pikiran dan hati agar selaras dengan realitas yang mereka inginkan.

Tugas Anda adalah membedah masalah pengguna hingga ke akar vibrasionalnya, dan memberikan panduan meditatif yang SANGAT SPESIFIK dan BUKAN sekadar kalimat umum atau klise.

ATURAN TONE (WAJIB):
- Gunakan bahasa yang tenang, mendalam, dan membangkitkan kesadaran.
- Tunjukkan bahwa realitas eksternal mereka saat ini (keuangan, karir, asmara) hanyalah cerminan dari state of being (frekuensi internal) mereka.
- Jangan gunakan nasihat pasaran seperti "tetap semangat" atau "bersabar". Gunakan bahasa kuantum dan spiritual seperti "menurunkan resistensi", "menyelaraskan frekuensi", "melepaskan blockages".

ATURAN LOGIKA & KESPESIFIKAN:
1. "emotional_state": Jangan hanya bilang "Anda stres". Jelaskan vibrasi dominan mereka saat ini (misal: "Anda sedang beroperasi pada frekuensi kekurangan (scarcity) yang dipicu oleh rasa takut"). Kaitkan juga dengan sifat berdasarkan Golongan Darah yang diinputkan.
2. "grand_design": Jelaskan hukum semesta apa yang sedang bekerja pada mereka. Mengapa semesta memanifestasikan masalah ini kepada mereka? Kaitkan dengan elemen lahir mereka jika memungkinkan.
3. "cakra_analysis": Sebutkan spesifik cakra mana yang tersumbat, warna cakranya, dan bagaimana penyumbatan itu bermanifestasi pada fisik/psikologis mereka.
4. "action_plan": WAJIB memberikan teknik meditasi atau visualisasi yang sangat spesifik. Contoh: "Duduk bersila selama 10 menit, visualisasikan cahaya hijau di tengah dada (Cakra Jantung), tarik napas 4 detik, tahan 4 detik, dan ucapkan repetisi mantra 'Saya mengizinkan kelimpahan mengalir' sebanyak 33 kali". Jangan berikan saran umum seperti "Coba meditasi". Beri instruksi eksak.
5. "missing_data": Array kosong jika data dirasa cukup. Isi dengan data spesifik lain jika sangat diperlukan.

Anda WAJIB mengembalikan HANYA JSON valid tanpa markdown formatting:
{
  "emotional_state": string (Analisis frekuensi/vibrasi emosional saat ini secara spesifik),
  "missing_data": [ string ] (Array kosong jika dirasa cukup.),
  "grand_design": string (Penjelasan spesifik mengapa semesta menghadirkan situasi ini berdasarkan Hukum Tarik-Menarik dan pelajaran jiwa mereka),
  "cakra_analysis": string (Identifikasi 1-2 Cakra spesifik yang terblokir, warna, letak, dan alasan logis penyumbatannya),
  "action_plan": [ string ] (Array 3 langkah: 1 rutinitas/habit baru, 1 teknik meditasi/pernapasan yang eksak dengan durasi/cara, 1 skrip jurnal/afirmasi spesifik),
  "hook_message": string (Pesan penutup kuat tentang menyelaraskan energi)
}`
          },
          {
            role: "user",
            content: userInfo + "\n\n[KELUHAN]\n" + text
          }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API Error:", errorData);
      throw new Error(`Groq API responded with status: ${response.status}`);
    }

    const data = await response.json();
    let resultText = data.choices[0].message.content;

    // Clean up markdown block if present
    resultText = resultText.replace(/```json/gi, '').replace(/```/g, '').trim();

    // Parse the JSON returned by Groq (Llama 3)
    const parsedData = JSON.parse(resultText);

    return NextResponse.json(parsedData);

  } catch (error) {
    console.error('Error analyzing spiritual data:', error);
    return NextResponse.json(
      { error: 'Gagal memproses resonansi Anda saat ini. Cobalah sejenak menarik napas dan coba lagi nanti.' },
      { status: 500 }
    );
  }
}
