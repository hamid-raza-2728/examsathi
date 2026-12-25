
import { useState } from "react";
import {
  Sparkles, Heart, Brain, RefreshCw,
  CheckCircle2, Star, Trophy, ShieldCheck,
  Zap, Sunrise
} from "lucide-react";

const situations = {
  focus: {
    title: "Aaj motivation nahi mil rahi?",
    subtitle: "Har din same nahi hota. Khud ko thoda time do aur positive rehne ki koshish karo.",
    icon: Zap,
    tips: [
      "Apne aap par bharosa rakho, tum kar sakte ho.",
      "Thoda break lo aur fresh feel karo.",
      "Dusron se apni journey compare mat karo.",
      "Apni chhoti-chhoti achievements ko appreciate karo."
    ]
  },
  marks: {
    title: "Marks kam aaye hain?",
    subtitle: "Ek exam ka result tumhari poori capability decide nahi karta.",
    icon: Star,
    tips: [
      "Kam marks aane ka matlab ye nahi ki tum kam capable ho.",
      "Apni galtiyon se seekho aur aage badho.",
      "Khud par bharosa kabhi kam mat hone do.",
      "Zarurat ho toh apne teacher ya family se baat karo."
    ]
  },
  pressure: {
    title: "Bahut pressure feel ho raha hai?",
    subtitle: "Kabhi-kabhi break lena bhi zaroori hota hai. Tumhari khushi aur sehat bhi important hai.",
    icon: Brain,
    tips: [
      "Kuch der relax karo aur gehri saans lo.",
      "Apni pareshani kisi bharosemand insaan se share karo.",
      "Apni daily routine ko balanced rakho.",
      "Proper sleep aur rest ko ignore mat karo."
    ]
  }
};

const habits = [
  "Subah positive soch ke saath din shuru karo.",
  "Khud ke liye thoda time nikalo.",
  "Dusron se apni comparison mat karo.",
  "Din ki ek achhi baat yaad karo."
];

function MotivationSection() {
  const [activeTab, setActiveTab] = useState("focus");
  const [completed, setCompleted] = useState([]);

  const current = situations[activeTab];
  const CurrentIcon = current.icon;
  const progress = (completed.length / habits.length) * 100;

  const toggleTask = (index) => {
    setCompleted(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-slate-50 px-5 py-16 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
            <Sparkles size={17} /> STUDENT MOTIVATION ZONE
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-5">
            Believe in Yourself!
            <span className="block text-indigo-600 mt-1">
              Tum kar sakte ho!
            </span>
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            Har student ki journey mein achhe aur bure din aate hain.
            Bas khud par bharosa rakho aur kabhi himmat mat haaro.
          </p>
        </div>

        {/* Hero */}
        <div className="grid md:grid-cols-2 mt-10 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 to-blue-800 shadow-xl">

          <div className="p-8 md:p-12 flex flex-col justify-center text-white">
            <span className="flex items-center gap-2 text-yellow-300 font-semibold text-sm">
              <Star size={18} /> A MESSAGE FOR YOU
            </span>

            <h3 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">
              Tumhari journey tumhari apni hai. Kisi se compare mat karo!
            </h3>

            <p className="text-blue-100 mt-5 leading-relaxed">
              Zaroori nahi ki tum har din perfect raho.
              Galtiyan hongi, mushkilein bhi aayengi, lekin
              har baar kuch naya seekhkar aage badhna hi asli progress hai.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <div className="bg-white/15 p-3 rounded-xl">
                <Heart size={24} className="text-pink-300" />
              </div>
              <span className="font-semibold text-sm">
                Khud par bharosa rakho. Aage badhte raho!
              </span>
            </div>
          </div>

          <div className="relative min-h-72 md:min-h-96">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
              alt="Students supporting each other"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 to-transparent" />
          </div>
        </div>

        {/* Situation Selector */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
              Aaj tum kaisa feel kar rahe ho?
            </h3>
            <p className="text-slate-500 mt-2">
              Apni situation select karo aur kuch achhi advice pao.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: "focus", label: "Motivation nahi hai" },
              { id: "marks", label: "Marks kam aaye" },
              { id: "pressure", label: "Pressure feel ho raha hai" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
                <CurrentIcon size={25} />
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-slate-900">
                {current.title}
              </h4>
            </div>

            <p className="text-slate-500 mt-3">{current.subtitle}</p>

            <div className="mt-6 space-y-4">
              {current.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm md:text-base">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Positive Habits */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">

          <div>
            <span className="text-indigo-600 text-sm font-bold tracking-wider">
              DAILY SELF-CARE
            </span>

            <h3 className="text-3xl font-bold text-slate-900 mt-3">
              Aaj khud ke liye kuch achha karo!
            </h3>

            <p className="text-slate-500 mt-3">
              Chhoti-chhoti achhi aadatein tumhare din ko
              behtar bana sakti hain.
            </p>

            <div className="mt-7 space-y-3">
              {habits.map((habit, index) => (
                <label
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl cursor-pointer hover:border-indigo-300 transition"
                >
                  <input
                    type="checkbox"
                    checked={completed.includes(index)}
                    onChange={() => toggleTask(index)}
                    className="w-5 h-5 accent-indigo-600 shrink-0"
                  />
                  <span className={`text-sm font-medium ${
                    completed.includes(index)
                      ? "line-through text-slate-400"
                      : "text-slate-700"
                  }`}>
                    {habit}
                  </span>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-between mt-5">
              <p className="text-indigo-700 font-semibold text-sm">
                {completed.length}/{habits.length} complete
              </p>

              <button
                onClick={() => setCompleted([])}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
              >
                <RefreshCw size={15} /> Reset
              </button>
            </div>
          </div>

          {/* Progress Card */}
          <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-3xl p-8 md:p-10 text-center">
            <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Trophy size={40} className="text-amber-500" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-6">
              Har Chhoti Koshish Important Hai!
            </h3>

            <p className="text-slate-600 mt-3">
              Har achhi aadat tumhare din ko thoda aur behtar
              bana sakti hai. Apni progress ko appreciate karo.
            </p>

            <div className="bg-white rounded-full h-3 mt-8 overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="font-bold text-indigo-700 mt-3">
              {Math.round(progress)}% completed
            </p>
          </div>
        </div>

        {/* Final Message */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-100 rounded-3xl p-8 md:p-12">
          <div className="flex justify-center gap-3 text-indigo-600">
            <ShieldCheck size={32} />
            <Sunrise size={32} />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mt-5">
            You Are Stronger Than You Think!
          </h3>

          <p className="text-slate-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Tumhari value sirf marks ya achievements se nahi hai.
            Apni khushi ka khayal rakho, khud par bharosa rakho
            aur apni speed se aage badho.
          </p>
        </div>

      </div>
    </section>
  );
}

export default MotivationSection;
