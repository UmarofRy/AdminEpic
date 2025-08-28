import React, { useState } from 'react';

const Rules = () => {
  const [selectedSection, setSelectedSection] = useState('umumiy');

  const ruleSections = {
    umumiy: {
      title: "📋 Umumiy Qoidalar",
      icon: "📋",
      rules: [
        {
          id: 1,
          title: "Hurmat va Odoblilik",
          description: "Barcha o'yinchilar va administratorlarga hurmat bilan muomala qiling.",
          details: [
            "Hech kimni haqorat qilmang yoki kamsitmang",
            "Irqchilik, seksizm va har qanday kamsitishga yo'l qo'ymang",
            "Boshqa o'yinchilarning din va e'tiqodlariga hurmat ko'rsating",
            "Odobsiz so'zlar va haqoratomuz iboralarni ishlatmang"
          ],
          punishment: "Ogohlantirish → Mute (1-24 soat) → Ban (1-30 kun)"
        },
        {
          id: 2,
          title: "Spam va Reklama",
          description: "Chat va server muhitini spamdan saqlang.",
          details: [
            "Bir xil xabarni qayta-qayta yozmang",
            "Boshqa serverlar reklamasini qilmang",
            "Shaxsiy ma'lumotlar (Discord, Telegram) ni ommaviy chatda ulashmang",
            "CAPS LOCK bilan yozmang (Baqirish)"
          ],
          punishment: "Mute (30 daqiqa - 24 soat)"
        },
        {
          id: 3,
          title: "O'yin Nomlari",
          description: "Mos va odobli o'yin nomlaridan foydalaning.",
          details: [
            "Haqoratomuz yoki nojo'ya nomlardan foydalanmang",
            "Boshqa mashhur o'yinchilar nomiga o'xshatmang",
            "Administratorlar nomlariga taqlid qilmang",
            "16 belgidan oshmasin va o'qilishi oson bo'lsin"
          ],
          punishment: "Majburiy nom o'zgartirish"
        }
      ]
    },
    oyinchi: {
      title: "🎮 O'yin Qoidalari",
      icon: "🎮",
      rules: [
        {
          id: 4,
          title: "Griefing (Buzg'unchilik)",
          description: "Boshqa o'yinchilarning binolari va hududlarini buzmang.",
          details: [
            "Boshqa o'yinchilar binolarini buzmang yoki o'zgartirmang",
            "Begona yerlardan resurslar olib ketmang",
            "PvP zonasidan tashqarida o'yinchilarga zarar bermang",
            "Tuzoqlar qo'ymang (faqat o'z hududingizda)"
          ],
          punishment: "Ban (1-30 kun) + Zarar qoplash"
        },
        {
          id: 5,
          title: "Cheats va Hacks",
          description: "Har qanday noadolat ustunlik beruvchi dasturlar taqiqlanadi.",
          details: [
            "X-Ray, Fly, Speed hack va shunga o'xshash cheatlar",
            "Auto-clicker va makrolar",
            "Duplication (nusxalash) buglaridan foydalanish",
            "Modified clientlar (faqat Optifine ruxsat etiladi)"
          ],
          punishment: "Darhol permanent ban"
        },
        {
          id: 6,
          title: "Savdo va Iqtisod",
          description: "Halol savdo qilish va iqtisodiy faoliyat.",
          details: [
            "Real pul evaziga o'yin buyumlari sotish taqiqlanadi",
            "Firibgarlik va aldash yo'l qo'y ilmaydi",
            "Scam (aldash) holatlarida administrator chaqiring",
            "Bazar narxlarini sud'ma haddan oshirib yubormang"
          ],
          punishment: "Ogohlantirish → Savdo taqiqi → Ban (3-15 kun)"
        }
      ]
    },
    texnik: {
      title: "⚙️ Texnik Qoidalar",
      icon: "⚙️",
      rules: [
        {
          id: 7,
          title: "Redstone va Avtomatizatsiya",
          description: "Server unumdorligini pasaytiruvchi qurilmalar taqiqlanadi.",
          details: [
            "Clock (soat) redstone qurilmalari taqiqlanadi",
            "Hopper chanlari 30 tadan oshmasin",
            "Mob fermalar 50x50 blokdan oshmasin",
            "Item duplication buglaridan foydalanmang"
          ],
          punishment: "Qurilmani o'chirish + Ogohlantirish"
        },
        {
          id: 8,
          title: "Binolar va Inshootlar",
          description: "Serverga mos va odobli binolar quring.",
          details: [
            "18+ yoki nojo'ya shakllar qurmang",
            "Server spawnidan 100 blok uzoqroqda quring",
            "Katta binolar uchun administrator ruxsatini oling",
            "AFK fermalar taqiqlanadi"
          ],
          punishment: "Binoni o'chirish + Ogohlantirish"
        }
      ]
    },
    jazo: {
      title: "⚖️ Jazo Tizimi",
      icon: "⚖️",
      rules: [
        {
          id: 9,
          title: "Mute Tizimi",
          description: "Chat qoidalarini buzganlar uchun mute jazoları.",
          details: [
            "1-chi marte: 30 daqiqa mute",
            "2-chi marte: 2 soat mute", 
            "3-chi marte: 24 soat mute",
            "Takroriy buzuvchilik: Permanent mute"
          ],
          punishment: "Progressiv mute tizimi"
        },
        {
          id: 10,
          title: "Ban Tizimi",
          description: "Og'ir qoidabuzarliklarga nisbatan ban jazoları.",
          details: [
            "Engil buzish: 1-7 kun ban",
            "O'rta buzish: 1-4 hafta ban",
            "Og'ir buzish: 1-6 oy ban",
            "Hacking/Cheating: Permanent ban"
          ],
          punishment: "Progressiv ban tizimi"
        }
      ]
    }
  };

  const sectionKeys = Object.keys(ruleSections);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            📜 Server Qoidalari
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Barcha o'yinchilar uchun muhim! Bu qoidalar serverda tartib va tinchlikni saqlash uchun yaratilgan.
            Qoidalarni bilmaslik javobgarlikdan ozod qilmaydi.
          </p>
        </div>

        {/* Important Notice */}
        <div className="card bg-gradient-to-r from-yellow-600 to-orange-600 mb-12 text-center">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3">⚠️ MUHIM ESLATMA</h3>
          <p className="text-lg">
            Serverda o'ynash orqali siz ushbu qoidalarni o'qib chiqqaningizni va rozi ekaningizni tasdiqlaysiz.
            Qoidalar buzilganda adminlar sizni ogohlantirmasdan jazo bera oladi.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h3 className="text-xl font-bold mb-6 text-primary-400">Bo'limlar</h3>
              <nav className="space-y-2">
                {sectionKeys.map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedSection(key)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 flex items-center gap-3 ${
                      selectedSection === key
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <span className="text-2xl">{ruleSections[key].icon}</span>
                    <span className="font-semibold">{ruleSections[key].title.replace(/^.+ /, '')}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl">{ruleSections[selectedSection].icon}</span>
                <h2 className="text-3xl font-bold text-primary-400">
                  {ruleSections[selectedSection].title}
                </h2>
              </div>

              {ruleSections[selectedSection].rules.map((rule, index) => (
                <div key={rule.id} className="card">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{rule.title}</h3>
                      <p className="text-gray-300 mb-4">{rule.description}</p>
                    </div>
                  </div>

                  <div className="ml-12">
                    <h4 className="font-semibold text-primary-400 mb-3">📝 Batafsil tushuntirishlar:</h4>
                    <ul className="space-y-2 mb-6">
                      {rule.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-3 text-gray-300">
                          <span className="text-primary-400 mt-1.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
                      <h5 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                        ⚖️ Jazo:
                      </h5>
                      <p className="text-red-300">{rule.punishment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Appeal Section */}
        <div className="mt-16 card bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">🔄 Murojaatlar</h3>
            <p className="text-lg mb-6 opacity-90">
              Agar siz jazoga rozi bo'lmasangiz yoki noto'g'ri jazo olgan deb hisoblasangiz, 
              administratorlarga murojaat qila olasiz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/GN_UMAROV" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 justify-center"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 6.728-.896 6.728-.302 1.617-1.124 1.913-1.124 1.913s-.896.297-1.617-.302c-.896-.598-4.066-2.712-4.066-2.712s-.299-.3 0-.599c1.124-1.121 2.712-2.712 3.608-3.608.599-.598.3-.896-.3-.299-1.124.896-4.365 2.712-4.365 2.712s-.598.3-1.421.3c-.599 0-1.617-.302-1.617-.302s-1.124-.599.599-1.124c4.066-1.421 8.729-3.906 8.729-3.906s1.124-.896 1.124 0z"/>
                </svg>
                Telegram orqali Murojaat
              </a>
              <a 
                href="/contact" 
                className="border-2 border-white text-white font-bold py-3 px-6 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Rasmiy Murojaat Yo'li
              </a>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Qoidalar oxirgi marta yangilangan: 15-Yanvar, 2024</p>
          <p className="mt-2">Qoidalar har doim o'zgarishi mumkin. Muntazam tekshirib turing!</p>
        </div>
      </div>
    </div>
  );
};

export default Rules;
