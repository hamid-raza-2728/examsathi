
import { useParams, useSearchParams, Link } from "react-router-dom";
import {
    BookOpen,
    FileText,
    ClipboardList,
    PlayCircle,
    ArrowLeft
} from "lucide-react";

const resourceNames = {
    subjects: "Subjects",
    guidance: "Class Guidance",
    "exam-pattern": "Exam Pattern",
    notes: "Study Notes",
    questions: "Practice Questions",
    "previous-papers": "Previous Year Papers",
    "model-papers": "Model Papers",
    syllabus: "Syllabus"
};

const subjectNames = {
    math: "Mathematics / गणित",
    science: "Science / विज्ञान",
    sst: "Social Science / सामाजिक विज्ञान",
    hindi: "Hindi / हिंदी",
    english: "English / अंग्रेज़ी",
    sanskrit: "Sanskrit / संस्कृत",
    urdu: "Urdu / उर्दू"
};

function ResourcePage({ classNumber }) {
    const { resource } = useParams();
    const [searchParams] = useSearchParams();

    const title = resourceNames[resource];
    const subject = searchParams.get("subject");
    const chapter = searchParams.get("chapter");

    const selectedSubject = subjectNames[subject] || subject;

    const isChapterResource = resource === "notes" || resource === "questions";

    return (
        <div className="min-h-screen bg-slate-50 px-5 md:px-10 py-12">

            <div className="max-w-7xl mx-auto">

                {/* Back Button */}
                <Link
                    to={`/guide/class${classNumber}`}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-8"
                >
                    <ArrowLeft size={18} />
                    Back to Guide
                </Link>

                {/* Page Heading */}
                <div className="bg-gradient-to-r from-blue-950 to-blue-700 text-white p-8 md:p-12 rounded-3xl">

                    <p className="text-blue-200 font-semibold">
                        Bihar Board · Class {classNumber}
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold mt-4">
                        {title || "Resource Not Found"}
                    </h1>

                    {isChapterResource && chapter ? (
                        <>
                            <p className="text-blue-100 mt-4">
                                Subject: {selectedSubject || "Not specified"}
                            </p>

                            <h2 className="text-xl md:text-2xl font-semibold mt-2">
                                Chapter: {chapter}
                            </h2>
                        </>
                    ) : (
                        <p className="text-blue-100 mt-4">
                            Explore {title?.toLowerCase()} for Class {classNumber}.
                        </p>
                    )}
                </div>

                {/* Chapter Resources */}
                {isChapterResource && chapter && (
                    <div className="mt-10">

                        <h2 className="text-2xl font-bold text-slate-900">
                            {resource === "notes"
                                ? "Study Material / अध्ययन सामग्री"
                                : "Practice Questions / अभ्यास प्रश्न"}
                        </h2>

                        <p className="text-slate-600 mt-2">
                            {resource === "notes"
                                ? "Is chapter ko samajhne ke liye notes aur explanations padho."
                                : "Apni preparation check karne ke liye questions solve karo."}
                        </p>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">

                            {resource === "notes" ? (
                                <>
                                    <ResourceCard
                                        icon={FileText}
                                        title="Chapter Notes"
                                        description="Chapter ke important concepts aur explanations."
                                    />

                                    <ResourceCard
                                        icon={BookOpen}
                                        title="Important Definitions"
                                        description="Exam ke liye important definitions aur key points."
                                    />

                                    <ResourceCard
                                        icon={PlayCircle}
                                        title="Video Explanation"
                                        description="Chapter ko video lectures ke through samjho."
                                        link={`https://www.youtube.com/results?search_query=${encodeURIComponent(`Class ${classNumber} Bihar Board ${chapter} explanation`)}`}
                                    />
                                </>
                            ) : (
                                <>
                                    <ResourceCard
                                        icon={ClipboardList}
                                        title="MCQ Practice"
                                        description="Chapter ke multiple-choice questions practice karo."
                                    />

                                    <ResourceCard
                                        icon={BookOpen}
                                        title="Short Answer Questions"
                                        description="Important short-answer questions solve karo."
                                    />

                                    <ResourceCard
                                        icon={FileText}
                                        title="Long Answer Questions"
                                        description="Detailed answer-writing practice karo."
                                    />
                                </>
                            )}

                        </div>
                    </div>
                )}

                {/* Generic Resource Message */}
                {!isChapterResource && (
                    <div className="bg-white rounded-2xl p-8 mt-10 border border-slate-200">
                        <p className="text-slate-600">
                            Resources for this section will be added here.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}

function ResourceCard({ icon: Icon, title, description, link }) {
    const content = (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-300 transition h-full">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <Icon size={25} />
            </div>

            <h3 className="font-bold text-lg mt-5 text-slate-900">
                {title}
            </h3>

            <p className="text-slate-600 text-sm mt-2">
                {description}
            </p>

            {link && (
                <span className="text-blue-600 text-sm font-semibold mt-4 inline-block">
                    Watch Videos →
                </span>
            )}
        </div>
    );

    return link ? (
        <a href={link} target="_blank" rel="noreferrer">
            {content}
        </a>
    ) : (
        content
    );
}

export default ResourcePage;
