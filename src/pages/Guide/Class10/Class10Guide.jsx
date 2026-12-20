import ChapterResources from "./components/ChapterResources";
import MotivationSection from "./components/MotivationSection";
import AfterClass10 from "./AfterClass10";
import {
    BookOpen,
    Target,
    Clock,
    Lightbulb,
    Calculator,
    FlaskConical,
    Globe,
    Languages,
    PlayCircle,
    Trophy,
    CalendarDays,
    ArrowRight,
    CheckCircle2,
    GraduationCap
} from "lucide-react";
import { Link } from "react-router-dom";

function Class10Guide() {

    const subjects = [
        {
            name: "Mathematics",
            description: "Concepts, formulas aur daily practice par focus karo.",
            icon: Calculator,
            color: "bg-blue-100 text-blue-600"
        },
        {
            name: "Science",
            description: "Physics, Chemistry aur Biology ko examples ke saath samjho.",
            icon: FlaskConical,
            color: "bg-green-100 text-green-600"
        },
        {
            name: "Social Science",
            description: "History, Geography, Civics aur Economics ko samjho.",
            icon: Globe,
            color: "bg-orange-100 text-orange-600"
        },
        {
            name: "Languages",
            description: "Grammar, writing skills aur comprehension ki practice karo.",
            icon: Languages,
            color: "bg-purple-100 text-purple-600"
        }
    ];

    const routine = [
        { time: "Morning", task: "Pichhle din ke topics revise karo." },
        { time: "Afternoon", task: "School ke concepts aur class notes complete karo." },
        { time: "Evening", task: "Mathematics aur Science ke questions solve karo." },
        { time: "Night", task: "Social Science aur Languages revise karo." }
    ];

    const tips = [
        "Har din padhai ka ek realistic target banao.",
        "Ratta lagane ke bajaye concepts samajhne ki koshish karo.",
        "Har chapter ke baad questions solve karo.",
        "Har week apna ek mock test zaroor do.",
        "Galat questions ki ek separate notebook banao.",
        "Revision ko preparation ka regular part rakho."
    ];

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-950 via-blue-800 to-indigo-700 text-white px-5 md:px-12 py-16">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <span className="bg-white/15 px-4 py-2 rounded-full text-sm">
                            Class 10 Student Guide
                        </span>

                        <h1 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
                            Class 10 ki preparation ab hogi smart aur easy!
                        </h1>

                        <p className="text-blue-100 mt-5 text-lg">
                            Sahi strategy, regular practice aur confidence ke saath
                            apne academic goals ki taraf badho.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link
                                to="/class10/bihar/subjects"
                                className="bg-white text-blue-900 px-6 py-3 rounded-xl font-semibold hover:bg-blue-100 transition"
                            >
                                Explore Subjects
                            </Link>

                            <Link
                                to="/class10/bihar/mock-test"
                                className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
                            >
                                Take a Mock Test
                            </Link>
                        </div>
                    </div>

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80"
                            alt="Student studying at a desk"
                            className="rounded-3xl shadow-2xl w-full h-72 md:h-96 object-cover"
                        />
                    </div>

                </div>
            </section>

            {/* Welcome */}
            <section className="max-w-7xl mx-auto px-5 md:px-12 py-14">

                <div className="text-center max-w-3xl mx-auto">
                    <span className="text-blue-600 font-semibold">
                        YOUR JOURNEY STARTS HERE
                    </span>

                    <h2 className="text-3xl font-bold text-slate-900 mt-3">
                        Class 10 sirf ek exam nahi, ek nayi shuruaat hai!
                    </h2>

                    <p className="text-slate-600 mt-4 leading-relaxed">
                        Class 10 mein achhe marks lane ke liye sirf zyada ghante
                        padhna zaroori nahi hai. Important hai ki tum concepts
                        samjho, questions practice karo aur regular revision karo.
                    </p>
                </div>

            </section>
            <MotivationSection />
            <AfterClass10 />
            {/* Subject Section */}
            <section className="max-w-7xl mx-auto px-5 md:px-12 pb-14">

                <div className="flex items-center justify-between flex-wrap gap-4 mb-7">
                    <div>
                        <p className="text-blue-600 font-semibold">LEARN SMART</p>
                        <h2 className="text-3xl font-bold text-slate-900 mt-2">
                            Subject-wise Preparation
                        </h2>
                    </div>

                    <Link
                        to="/class10/bihar/subjects"
                        className="text-blue-600 font-semibold flex items-center gap-2"
                    >
                        All Subjects <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {subjects.map((subject, index) => {
                        const Icon = subject.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition"
                            >
                                <div className={`${subject.color} w-14 h-14 rounded-xl flex items-center justify-center`}>
                                    <Icon size={28} />
                                </div>

                                <h3 className="text-xl font-bold mt-5">
                                    {subject.name}
                                </h3>

                                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                                    {subject.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </section>
             <ChapterResources />
            {/* Study Routine */}
            <section className="bg-blue-50 py-14 px-5 md:px-12">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <p className="text-blue-600 font-semibold">
                            PLAN YOUR DAY
                        </p>

                        <h2 className="text-3xl font-bold mt-2 text-slate-900">
                            Ek simple daily study routine
                        </h2>

                        <p className="text-slate-600 mt-4">
                            Apne school timing aur personal routine ke according
                            is plan ko adjust kar sakte ho.
                        </p>

                        <div className="mt-7 space-y-4">

                            {routine.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex gap-4 bg-white p-4 rounded-xl shadow-sm"
                                >
                                    <div className="bg-blue-100 text-blue-600 w-11 h-11 rounded-lg flex items-center justify-center shrink-0">
                                        <Clock size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            {item.time}
                                        </h3>
                                        <p className="text-sm text-slate-600 mt-1">
                                            {item.task}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=80"
                        alt="Study planning notebook"
                        className="rounded-3xl w-full h-80 object-cover shadow-lg"
                    />

                </div>
            </section>

            {/* Preparation Tips */}
            <section className="max-w-7xl mx-auto px-5 md:px-12 py-14">

                <div className="text-center mb-9">
                    <p className="text-blue-600 font-semibold">
                        STUDY SMARTER
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        Preparation ke 6 golden rules
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

                    {tips.map((tip, index) => (
                        <div
                            key={index}
                            className="flex gap-3 bg-white border border-slate-100 shadow-sm p-5 rounded-xl"
                        >
                            <CheckCircle2
                                className="text-green-500 shrink-0"
                                size={23}
                            />

                            <p className="text-slate-700">{tip}</p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Video Learning */}
            <section className="bg-slate-900 text-white py-14 px-5 md:px-12">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <div className="flex items-center gap-2 text-blue-300">
                            <PlayCircle size={22} />
                            <span className="font-semibold">VIDEO LEARNING</span>
                        </div>

                        <h2 className="text-3xl font-bold mt-4">
                            Video lectures se concepts ko aur easy banao.
                        </h2>

                        <p className="text-slate-300 mt-4">
                            Jab koi topic samajh na aaye, use visual examples
                            aur explanations ke through dobara seekho.
                        </p>

                        <a
                            href="https://www.youtube.com/results?search_query=class+10+maths+science+chapter+wise+lectures"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-blue-600 px-6 py-3 rounded-xl mt-7 font-semibold hover:bg-blue-700 transition"
                        >
                            <PlayCircle size={20} />
                            Explore Video Lectures
                        </a>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1584697964358-3e14ca57658b?auto=format&fit=crop&w=1000&q=80"
                        alt="Online learning"
                        className="rounded-3xl w-full h-72 object-cover"
                    />

                </div>
            </section>

            {/* Exam Preparation */}
            <section className="max-w-7xl mx-auto px-5 md:px-12 py-14">

                <div className="bg-white border border-slate-100 rounded-3xl shadow-sm p-7 md:p-10">

                    <div className="flex items-center gap-3">
                        <Trophy className="text-yellow-500" size={30} />
                        <h2 className="text-2xl md:text-3xl font-bold">
                            Exam se pehle kya karna hai?
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mt-8">

                        <div>
                            <BookOpen className="text-blue-600" size={28} />
                            <h3 className="font-bold mt-3">Revision</h3>
                            <p className="text-slate-600 text-sm mt-2">
                                Important concepts, formulas aur notes revise karo.
                            </p>
                        </div>

                        <div>
                            <Target className="text-green-600" size={28} />
                            <h3 className="font-bold mt-3">Practice</h3>
                            <p className="text-slate-600 text-sm mt-2">
                                Previous year questions aur mock tests solve karo.
                            </p>
                        </div>

                        <div>
                            <CalendarDays className="text-purple-600" size={28} />
                            <h3 className="font-bold mt-3">Time Management</h3>
                            <p className="text-slate-600 text-sm mt-2">
                                Exam time ke according answer writing ki practice karo.
                            </p>
                        </div>

                    </div>

                    <Link
                        to="/class10/bihar/previous-papers"
                        className="inline-flex items-center gap-2 text-blue-600 font-semibold mt-8"
                    >
                        Practice Previous Year Papers
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

            {/* Motivation Footer */}
            <section className="px-5 md:px-12 pb-14">

                <div className="max-w-7xl mx-auto bg-gradient-to-r from-indigo-700 to-blue-600 text-white rounded-3xl p-8 md:p-12 text-center">

                    <GraduationCap size={42} className="mx-auto" />

                    <h2 className="text-3xl font-bold mt-4">
                        Believe in yourself. Keep learning. Keep growing.
                    </h2>

                    <p className="text-blue-100 mt-4 max-w-2xl mx-auto">
                        Har expert kabhi beginner tha. Aaj se apni preparation
                        ko ek nayi direction do.
                    </p>

                    <Link
                        to="/class10/bihar/mock-test"
                        className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-bold mt-7 hover:bg-blue-50 transition"
                    >
                        Start Practicing <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

        </div>
    );
}

export default Class10Guide;
