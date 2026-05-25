import { useState } from "react";
import styles from "./styles.module.css";
import { PageProps } from "../../types";

export default function HadarJokePage({ onBack }: PageProps) {
  // המערך ששומר את שתי הבדיחות שלך (הלחם והביצים + הדוב והעכבר)
  const jokes = [
    {
      id: 1,
      emoji: "🥚🍞",
      title: "ההבדל הקטן...",
      content: (
        <>
          <p>
            אשתו של מתכנת מבקשת ממנו: <span className="font-semibold text-amber-800">"תקפוץ רגע למכולת, תקנה כיכר לחם. אה, ואם יש ביצים – תביא עשר".</span>
          </p>
          <p>
            אחרי חצי שעה המתכנת חוזר הביתה עם <span className="underline decoration-amber-500 decoration-2 font-bold text-slate-800">10 כיכרות לחם</span>.
          </p>
          <p>
            אשתו המומה: <span className="italic text-slate-600">"למה קנית עשר כיכרות לחם?!"</span>
          </p>
          <p className="text-xl md:text-2xl font-bold text-amber-700 bg-amber-50/60 py-3 px-5 rounded-2xl border border-amber-100/70 mt-6 text-center">
            המתכנת עונה: "כי היו ביצים". 🤖👨‍💻
          </p>
        </>
      )
    },
    {
      id: 2,
      emoji: "🐻🐭",
      title: "המשאלה האחרונה...",
      content: (
        <>
          <p>
            דוב ועכבר רצים ביער, פתאום מגיעה פיית המשאלות: <span className="font-semibold text-amber-800">"לכל אחד מכם יש 3 משאלות!"</span>
          </p>
          <p>
            הדוב מבקש: <span className="text-slate-800 font-medium">"שכל הדובים ביער יהיו נקבות!"</span> העכבר חושב: <span className="text-slate-800 font-medium">"אני רוצה קסדה של אופנוע!"</span>
          </p>
          <p>
            במשאלה השנייה הדוב: <span className="text-slate-800 font-medium">"שכל הדובים בעולם יהיו נקבות!"</span> העכבר: <span className="text-slate-800 font-medium">"אני רוצה אופנוע מהיר!"</span>
          </p>
          <p>
            במשאלה האחרונה הדוב מחייך: <span className="text-slate-800 font-medium">"שכל הדובים ביקום יהיו נקבות!"</span>
          </p>
          <p className="text-xl md:text-2xl font-bold text-amber-700 bg-amber-50/60 py-3 px-5 rounded-2xl border border-amber-100/70 mt-6 text-center">
            העכבר חובש קסדה, מניע את האופנוע ואומר: "אני רוצה שהדוב יהיה גיי!" וטס משם... 🏍️💨
          </p>
        </>
      )
    }
  ];

  // סטייט שמנהל איזו בדיחה מוצגת (0 עבור הראשונה, 1 עבור השנייה)
  const [currentJokeIndex, setCurrentJokeIndex] = useState(0);

  // פונקציה להחלפת בדיחה
  const toggleJoke = () => {
    setCurrentJokeIndex((prevIndex) => (prevIndex === 0 ? 1 : 0));
  };

  const currentJoke = jokes[currentJokeIndex];

  return (
    <div className={`joke-page ${styles.jokePage} min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-tr from-amber-50 via-orange-50 to-yellow-100 p-4 font-sans antialiased`}>
      
      {/* אמוג'י משתנה דינמית */}
      <div className="text-6xl mb-6 animate-bounce duration-1000 select-none">
        {currentJoke.emoji}
      </div>

      {/* כרטיס הבדיחה המעוצב שלך */}
      <div className="w-full max-w-xl bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 text-center transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]">
        
        {/* כותרת דינמית */}
        <h2 className="text-2xl md:text-3xl font-bold text-amber-900 leading-snug mb-6">
          {currentJoke.title}
        </h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto mb-6 rounded-full" />

        {/* תוכן הבדיחה המשתנה */}
        <div className="text-lg md:text-xl text-slate-700 space-y-4 text-right rtl leading-relaxed font-medium">
          {currentJoke.content}
        </div>

      </div>

      {/* אזור הכפתורים בתחתית */}
      <div className="flex gap-4 mt-8">
        {/* כפתור להחלפת הבדיחה */}
        <button 
          onClick={toggleJoke}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm md:text-base cursor-pointer"
        >
          <span>🔄 בדיחה הבאה</span>
        </button>

        {/* כפתור חזרה המקורי של הדף */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold px-6 py-3 rounded-full shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm md:text-base cursor-pointer"
        >
          <span>← דף הבית</span>
        </button>
      </div>

    </div>
  );
}