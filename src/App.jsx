import { useState } from "react";

function App() {
    // =========================
    // STATES
    // =========================

    const [week, setWeek] = useState("");
    const [development, setDevelopment] = useState("");
    const [experience, setExperience] = useState("");
    const [weekTip, setWeekTip] = useState("");

    const [lmpDate, setLmpDate] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [tip, setTip] = useState("");

    const [checkedItems, setCheckedItems] = useState([]);

    const [journal, setJournal] = useState("");
    const [savedJournal, setSavedJournal] = useState("");

    const [mood, setMood] = useState("");

    const [questions, setQuestions] = useState("");
    const [savedQuestions, setSavedQuestions] = useState("");

    const [userQuestion, setUserQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    const [waterCount, setWaterCount] = useState(0);

    const [nameGender, setNameGender] = useState("all");

    // =========================
    // CHECK BABY DEVELOPMENT
    // =========================

    const checkDevelopment = () => {
        if (!week) {
            setDevelopment("Please select a pregnancy week first.");
            setExperience("");
            setWeekTip("");
            return;
        }

        const weekNumber = Number(week);

        if (weekNumber <= 4) {
            setDevelopment(
                "Your pregnancy journey is beginning. Your baby's development is just starting."
            );

            setExperience(
                "You may not notice many pregnancy symptoms yet. Your body is beginning to prepare for pregnancy."
            );

            setWeekTip(
                "Start taking care of yourself with healthy food, rest, and regular healthcare."
            );
        } else if (weekNumber <= 8) {
            setDevelopment(
                "Your baby's major organs are beginning to develop. Important changes are happening."
            );

            setExperience(
                "You may experience tiredness, nausea, breast tenderness, or changes in appetite."
            );

            setWeekTip(
                "Rest when you need to and stay hydrated."
            );
        } else if (weekNumber <= 12) {
            setDevelopment(
                "Your baby is growing rapidly and developing important features."
            );

            setExperience(
                "Morning sickness and tiredness may still be present, although symptoms can vary."
            );

            setWeekTip(
                "Keep your prenatal appointments and discuss any concerns with your healthcare provider."
            );
        } else if (weekNumber <= 20) {
            setDevelopment(
                "Your baby continues to grow. You may begin noticing movement around this stage."
            );

            setExperience(
                "You may have more energy and your pregnancy bump may become more noticeable."
            );

            setWeekTip(
                "Continue eating a balanced diet and getting enough rest."
            );
        } else if (weekNumber <= 27) {
            setDevelopment(
                "Your baby is growing stronger and becoming more active."
            );

            setExperience(
                "You may notice stronger movements and continued changes in your body."
            );

            setWeekTip(
                "Stay hydrated and keep up with recommended prenatal care."
            );
        } else if (weekNumber <= 32) {
            setDevelopment(
                "Your baby is gaining weight and continuing to develop in preparation for birth."
            );

            setExperience(
                "You may experience tiredness, back discomfort, or stronger baby movements."
            );

            setWeekTip(
                "Make time for rest and talk with your healthcare provider about any new symptoms."
            );
        } else if (weekNumber <= 36) {
            setDevelopment(
                "Your baby is getting ready for birth and continues gaining weight."
            );

            setExperience(
                "You may feel more uncomfortable as your baby grows and your body prepares for birth."
            );

            setWeekTip(
                "Prepare for birth and keep attending your prenatal appointments."
            );
        } else {
            setDevelopment(
                "Your pregnancy is reaching the final weeks. Your baby is preparing for birth."
            );

            setExperience(
                "You may notice increased pressure, stronger movements, or other signs that your body is preparing for birth."
            );

            setWeekTip(
                "Follow your healthcare provider's guidance and contact them if you have concerns."
            );
        }
    };

    // =========================
    // DUE DATE CALCULATOR
    // =========================

    const calculateDueDate = () => {
        if (!lmpDate) {
            setDueDate(
                "Please select the first day of your last menstrual period."
            );
            return;
        }

        const date = new Date(lmpDate);

        date.setDate(date.getDate() + 280);

        const options = {
            year: "numeric",
            month: "long",
            day: "numeric",
        };

        setDueDate(
            `Estimated due date: ${date.toLocaleDateString(
                "en-US",
                options
            )}`
        );
    };

    // =========================
    // PREGNANCY TIPS
    // =========================

    const showTip = () => {
        const tips = [
            "Stay hydrated and drink enough water throughout the day.",
            "Eat a balanced diet with fruits, vegetables, whole grains and protein.",
            "Get enough rest and listen to your body.",
            "Attend your recommended prenatal appointments.",
            "Avoid smoking, alcohol and other harmful substances during pregnancy.",
        ];

        const randomTip =
            tips[Math.floor(Math.random() * tips.length)];

        setTip(randomTip);
    };

    // =========================
    // CHECKLIST
    // =========================

    const toggleChecklist = (item) => {
        if (checkedItems.includes(item)) {
            setCheckedItems(
                checkedItems.filter((check) => check !== item)
            );
        } else {
            setCheckedItems([...checkedItems, item]);
        }
    };

    // =========================
    // JOURNAL
    // =========================

    const saveJournal = () => {
        if (!journal.trim()) {
            setSavedJournal("Please write something first.");
            return;
        }

        setSavedJournal(journal);
    };

    // =========================
    // QUESTIONS
    // =========================

    const askQuestion = () => {
        const question = userQuestion.toLowerCase().trim();

        if (!question) {
            setAnswer("Please type a question first.");
            return;
        }

        if (
            question.includes("how long") ||
            question.includes("40 weeks")
        ) {
            setAnswer(
                "A typical pregnancy lasts approximately 40 weeks, counted from the first day of the last menstrual period."
            );
        } else if (
            question.includes("movement") ||
            question.includes("move")
        ) {
            setAnswer(
                "Many people begin noticing their baby's movements during the middle part of pregnancy, but the timing can vary."
            );
        } else if (
            question.includes("appointment") ||
            question.includes("doctor")
        ) {
            setAnswer(
                "Prenatal appointments are important for monitoring pregnancy and discussing questions or concerns with a healthcare provider."
            );
        } else if (
            question.includes("water") ||
            question.includes("drink")
        ) {
            setAnswer(
                "Staying hydrated is important during pregnancy. Drink water regularly throughout the day."
            );
        } else if (
            question.includes("food") ||
            question.includes("eat") ||
            question.includes("diet")
        ) {
            setAnswer(
                "A balanced diet with a variety of nutritious foods can support a healthy pregnancy. Ask your healthcare provider about your individual nutritional needs."
            );
        } else if (
            question.includes("due date") ||
            question.includes("birth")
        ) {
            setAnswer(
                "Your estimated due date is usually calculated as about 40 weeks from the first day of your last menstrual period."
            );
        } else {
            setAnswer(
                "I don't have an answer for that question yet. Please discuss your question with a qualified healthcare provider."
            );
        }
    };

    // =========================
    // RETURN
    // =========================

    return (
        <div className="app">

            {/* =========================
                HEADER
            ========================= */}

            <header className="header">

                <div className="logo">
                    MammaCare
                </div>

                <nav>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#features">Features</a>
                    <a href="#pregnancy">Pregnancy</a>
                </nav>

            </header>


            {/* =========================
                HOME
            ========================= */}

            <section id="home" className="hero">

                <div className="hero-text">

                    <p className="section-label">
                        YOUR WORLDWIDE PREGNANCY COMPANION
                    </p>

                    <h1>
                        Welcome to <span>MammaCare</span>
                    </h1>

                    <p>
                        A simple pregnancy companion designed to help
                        mothers understand pregnancy week by week.
                    </p>

                    <a
                        href="#pregnancy"
                        className="hero-btn"
                    >
                        Get Started
                    </a>

                </div>

                <div className="hero-image">

                    <div className="baby-icon">
                        🤰
                    </div>

                </div>

            </section>


            {/* =========================
                ABOUT
            ========================= */}

            <section id="about" className="about">

                <p className="section-label">
                    ABOUT MAMMACARE
                </p>

                <h2>
                    Supporting You Through Your Pregnancy Journey
                </h2>

                <p>
                    MammaCare provides simple tools and information
                    to help expectant mothers understand pregnancy,
                    track important stages and learn about baby
                    development.
                </p>

            </section>


            {/* =========================
                FEATURES
            ========================= */}

            <section id="features" className="features">

                <p className="section-label">
                    OUR FEATURES
                </p>

                <h2>
                    Helpful Pregnancy Tools
                </h2>

                <div className="feature-grid">


                    {/* DUE DATE */}

                    <div className="feature-card">

                        <div className="icon">
                            📅
                        </div>

                        <h3>
                            Pregnancy Due Date Calculator
                        </h3>

                        <p>
                            Enter the first day of your last menstrual
                            period to estimate your due date.
                        </p>

                        <input
                            type="date"
                            value={lmpDate}
                            onChange={(e) =>
                                setLmpDate(e.target.value)
                            }
                        />

                        <button
                            className="feature-btn"
                            onClick={calculateDueDate}
                        >
                            Calculate Due Date
                        </button>

                        {dueDate && (
                            <div className="result">
                                {dueDate}
                            </div>
                        )}

                    </div>


                    {/* TIPS */}

                    <div className="feature-card">

                        <div className="icon">
                            💗
                        </div>

                        <h3>
                            Pregnancy Tips
                        </h3>

                        <p>
                            Get simple tips that can help you during
                            your pregnancy journey.
                        </p>

                        <button
                            className="feature-btn"
                            onClick={showTip}
                        >
                            Show Pregnancy Tip
                        </button>

                        {tip && (
                            <div className="tip-result">

                                <div className="tip-result-icon">
                                    💗
                                </div>

                                <h4>
                                    Today's Pregnancy Tip
                                </h4>

                                <p>
                                    {tip}
                                </p>

                            </div>
                        )}

                    </div>


                    {/* DEVELOPMENT */}

                    <div className="feature-card">

                        <div className="icon">
                            👶
                        </div>

                        <h3>
                            Baby Development
                        </h3>

                        <p>
                            Learn how your baby develops throughout
                            pregnancy.
                        </p>

                        <a
                            href="#pregnancy"
                            className="feature-btn"
                        >
                            View Development
                        </a>

                    </div>

                </div>

            </section>


            {/* =========================
                PREGNANCY
            ========================= */}

            <section
                id="pregnancy"
                className="pregnancy"
            >

                <div className="pregnancy-content">

                    <p className="section-label">
                        YOUR PREGNANCY JOURNEY
                    </p>

                    <h2>
                        Pregnancy Week by Week
                    </h2>

                    <p>
                        Select your pregnancy week to learn more
                        about this stage of your journey.
                    </p>


                    {/* WEEK SELECTOR */}

                    <div className="week-selector">

                        <label htmlFor="pregnancyWeek">
                            Select your pregnancy week
                        </label>

                        <select
                            id="pregnancyWeek"
                            value={week}
                            onChange={(e) => {
                                setWeek(e.target.value);
                                setDevelopment("");
                                setExperience("");
                                setWeekTip("");
                            }}
                        >

                            <option value="">
                                Select a week
                            </option>

                            {Array.from(
                                { length: 40 },
                                (_, index) => index + 1
                            ).map((weekNumber) => (

                                <option
                                    key={weekNumber}
                                    value={weekNumber}
                                >
                                    Week {weekNumber}
                                </option>

                            ))}

                        </select>

                        <button
                            className="feature-btn"
                            onClick={checkDevelopment}
                        >
                            Check Development
                        </button>

                    </div>


                    {/* DEVELOPMENT RESULT */}

                    {development && (

                        <div className="week-result">

                            <div className="result-icon">
                                👶
                            </div>

                            <h3>
                                Pregnancy Week {week}
                            </h3>

                            <div className="week-detail">

                                <h4>
                                    👶 Baby Development
                                </h4>

                                <p>
                                    {development}
                                </p>

                            </div>

                            <div className="week-detail">

                                <h4>
                                    🤰 What You May Experience
                                </h4>

                                <p>
                                    {experience}
                                </p>

                            </div>

                            <div className="week-detail">

                                <h4>
                                    💡 Helpful Tip
                                </h4>

                                <p>
                                    {weekTip}
                                </p>

                            </div>

                        </div>

                    )}


                    {/* PROGRESS */}

                    {week && (

                        <div className="progress-section">

                            <div className="progress-info">

                                <span>
                                    Pregnancy Progress
                                </span>

                                <strong>
                                    {Math.round(
                                        (Number(week) / 40) * 100
                                    )}
                                    %
                                </strong>

                            </div>

                            <div className="progress-bar">

                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${Math.min(
                                            (Number(week) / 40) * 100,
                                            100
                                        )}%`,
                                    }}
                                ></div>

                            </div>

                            <p>
                                Week {week} of approximately 40 weeks
                            </p>

                        </div>

                    )}


                    {/* PROGRESS SUMMARY */}

                    {week && (

                        <div className="progress-summary">

                            <div className="summary-icon">
                                🤰
                            </div>

                            <h2>
                                Your Pregnancy Progress
                            </h2>

                            <p>
                                You are currently at{" "}
                                <strong>
                                    Week {week}
                                </strong>.
                            </p>

                            <p>
                                You have completed approximately{" "}
                                <strong>
                                    {Math.round(
                                        (Number(week) / 40) * 100
                                    )}
                                    %
                                </strong>{" "}
                                of your pregnancy journey.
                            </p>

                            <div className="summary-info">

                                <div>
                                    <strong>
                                        {week}
                                    </strong>

                                    <span>
                                        Weeks Completed
                                    </span>
                                </div>

                                <div>
                                    <strong>
                                        {Math.max(
                                            40 - Number(week),
                                            0
                                        )}
                                    </strong>

                                    <span>
                                        Weeks Remaining
                                    </span>
                                </div>

                            </div>

                        </div>

                    )}


                    {/* COUNTDOWN */}

                    {week && (

                        <div className="weeks-remaining">

                            <div className="remaining-icon">
                                📅
                            </div>

                            <h2>
                                Pregnancy Countdown
                            </h2>

                            <p>
                                You are on{" "}
                                <strong>
                                    Week {week}
                                </strong>{" "}
                                of your approximately
                                40-week pregnancy.
                            </p>

                            <div className="countdown-number">
                                {Math.max(
                                    40 - Number(week),
                                    0
                                )}
                            </div>

                            <p>
                                weeks remaining
                            </p>

                            <div className="countdown-message">
                                💗 Keep taking care of yourself and
                                attending your recommended prenatal
                                appointments.
                            </div>

                        </div>

                    )}


                    {/* =========================
                        TRIMESTERS
                    ========================= */}

                    <h2 className="trimester-title">
                        Explore Pregnancy Trimesters
                    </h2>

                    <div className="trimester-container">


                        {/* FIRST */}

                        <div className="trimester-card">

                            <div className="trimester-icon">
                                🌱
                            </div>

                            <h3>
                                First Trimester
                            </h3>

                            <p>
                                Weeks 1–12
                            </p>

                            <span>
                                Early pregnancy begins and your baby's
                                major organs start developing.
                            </span>

                            <button
                                className="trimester-btn"
                                onClick={() => {
                                    setWeek("8");
                                    setDevelopment(
                                        "Your baby's major organs are beginning to develop. Important changes are happening during the first trimester."
                                    );
                                    setExperience(
                                        "You may experience tiredness, nausea, breast tenderness, or changes in appetite."
                                    );
                                    setWeekTip(
                                        "Rest when you need to and stay hydrated."
                                    );

                                    document
                                        .getElementById("pregnancy")
                                        .scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                            >
                                Explore →
                            </button>

                        </div>


                        {/* SECOND */}

                        <div className="trimester-card">

                            <div className="trimester-icon">
                                🌷
                            </div>

                            <h3>
                                Second Trimester
                            </h3>

                            <p>
                                Weeks 13–27
                            </p>

                            <span>
                                Your baby continues to grow and you may
                                begin noticing more movement.
                            </span>

                            <button
                                className="trimester-btn"
                                onClick={() => {
                                    setWeek("20");
                                    setDevelopment(
                                        "Your baby is growing and developing. You may begin noticing more movement around this stage."
                                    );
                                    setExperience(
                                        "You may have more energy and your pregnancy bump may become more noticeable."
                                    );
                                    setWeekTip(
                                        "Continue eating a balanced diet and getting enough rest."
                                    );

                                    document
                                        .getElementById("pregnancy")
                                        .scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                            >
                                Explore →
                            </button>

                        </div>


                        {/* THIRD */}

                        <div className="trimester-card">

                            <div className="trimester-icon">
                                🌸
                            </div>

                            <h3>
                                Third Trimester
                            </h3>

                            <p>
                                Weeks 28–40
                            </p>

                            <span>
                                Your baby continues growing and prepares
                                for birth.
                            </span>

                            <button
                                className="trimester-btn"
                                onClick={() => {
                                    setWeek("32");
                                    setDevelopment(
                                        "Your baby is growing, gaining weight and preparing for birth."
                                    );
                                    setExperience(
                                        "You may experience tiredness, back discomfort, or stronger baby movements."
                                    );
                                    setWeekTip(
                                        "Make time for rest and talk with your healthcare provider about any new symptoms."
                                    );

                                    document
                                        .getElementById("pregnancy")
                                        .scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                            >
                                Explore →
                            </button>

                        </div>

                    </div>


                    {/* =========================
                        CHECKLIST
                    ========================= */}

                    <div className="checklist-section">

                        <p className="section-label">
                            STAY ORGANIZED
                        </p>

                        <h2>
                            Pregnancy Checklist
                        </h2>

                        <p>
                            Keep track of some helpful pregnancy tasks.
                        </p>

                        <div className="checklist">

                            {[
                                "Schedule a prenatal appointment",
                                "Take recommended prenatal vitamins",
                                "Drink enough water",
                                "Eat a balanced diet",
                                "Get enough rest",
                                "Prepare questions for your healthcare provider",
                            ].map((item) => (

                                <label
                                    key={item}
                                    className={`checklist-item ${checkedItems.includes(item)
                                            ? "checked"
                                            : ""
                                        }`}
                                >

                                    <input
                                        type="checkbox"
                                        checked={checkedItems.includes(item)}
                                        onChange={() =>
                                            toggleChecklist(item)
                                        }
                                    />

                                    <span>
                                        {item}
                                    </span>

                                </label>

                            ))}

                        </div>

                        <p className="checklist-count">
                            {checkedItems.length} of 6 completed
                        </p>

                    </div>


                    {/* =========================
                        JOURNAL
                    ========================= */}

                    <div className="journal-section">

                        <p className="section-label">
                            YOUR JOURNEY
                        </p>

                        <h2>
                            Pregnancy Journal
                        </h2>

                        <p>
                            Write down your thoughts, feelings,
                            and special moments.
                        </p>

                        <textarea
                            value={journal}
                            onChange={(e) =>
                                setJournal(e.target.value)
                            }
                            placeholder="Write something about your pregnancy journey..."
                            rows="6"
                        ></textarea>

                        <button
                            className="feature-btn"
                            onClick={saveJournal}
                        >
                            Save Journal Entry
                        </button>

                        {savedJournal && (

                            <div className="journal-result">

                                <h3>
                                    Your Journal Entry
                                </h3>

                                <p>
                                    {savedJournal}
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            </section>


            {/* =========================
                MOOD TRACKER
            ========================= */}

            <div className="mood-section">

                <p className="section-label">
                    HOW ARE YOU FEELING?
                </p>

                <h2>
                    Pregnancy Mood Tracker
                </h2>

                <p>
                    Choose the mood that best describes how you feel today.
                </p>

                <div className="mood-grid">

                    <button
                        className={
                            mood === "Happy"
                                ? "mood active"
                                : "mood"
                        }
                        onClick={() => setMood("Happy")}
                    >
                        😊
                        <span>Happy</span>
                    </button>

                    <button
                        className={
                            mood === "Calm"
                                ? "mood active"
                                : "mood"
                        }
                        onClick={() => setMood("Calm")}
                    >
                        😌
                        <span>Calm</span>
                    </button>

                    <button
                        className={
                            mood === "Excited"
                                ? "mood active"
                                : "mood"
                        }
                        onClick={() => setMood("Excited")}
                    >
                        🥰
                        <span>Excited</span>
                    </button>

                    <button
                        className={
                            mood === "Tired"
                                ? "mood active"
                                : "mood"
                        }
                        onClick={() => setMood("Tired")}
                    >
                        😴
                        <span>Tired</span>
                    </button>

                </div>

                {mood && (
                    <div className="mood-result">
                        You are feeling{" "}
                        <strong>{mood}</strong> today 💗
                    </div>
                )}

            </div>


            {/* =========================
                MILESTONES
            ========================= */}

            <div className="milestones-section">

                <p className="section-label">
                    SPECIAL MOMENTS
                </p>

                <h2>
                    Pregnancy Milestones
                </h2>

                <p>
                    Discover some special moments you may experience
                    during pregnancy.
                </p>

                <div className="milestones-grid">

                    <div className="milestone-card">
                        <div className="milestone-icon">💗</div>

                        <h3>
                            Positive Pregnancy Test
                        </h3>

                        <p>
                            A positive test can be an exciting first
                            step in your pregnancy journey.
                        </p>

                        <span>
                            Early pregnancy
                        </span>
                    </div>

                    <div className="milestone-card">
                        <div className="milestone-icon">🩺</div>

                        <h3>
                            First Prenatal Visit
                        </h3>

                        <p>
                            Your healthcare provider can check your
                            pregnancy and discuss your care.
                        </p>

                        <span>
                            Early pregnancy
                        </span>
                    </div>

                    <div className="milestone-card">
                        <div className="milestone-icon">❤️</div>

                        <h3>
                            Baby's Heartbeat
                        </h3>

                        <p>
                            Your baby's heart develops during the
                            early stages of pregnancy.
                        </p>

                        <span>
                            Early development
                        </span>
                    </div>

                    <div className="milestone-card">
                        <div className="milestone-icon">👣</div>

                        <h3>
                            Feeling Baby Move
                        </h3>

                        <p>
                            As pregnancy progresses, you may begin
                            to notice your baby's movements.
                        </p>

                        <span>
                            Middle pregnancy
                        </span>
                    </div>

                    <div className="milestone-card">
                        <div className="milestone-icon">🛍️</div>

                        <h3>
                            Preparing for Baby
                        </h3>

                        <p>
                            You can begin preparing things you may
                            need for your baby's arrival.
                        </p>

                        <span>
                            Later pregnancy
                        </span>
                    </div>

                    <div className="milestone-card">
                        <div className="milestone-icon">👶</div>

                        <h3>
                            Baby's Arrival
                        </h3>

                        <p>
                            The final milestone is meeting your baby
                            and beginning a new chapter.
                        </p>

                        <span>
                            Around the due date
                        </span>
                    </div>

                </div>

            </div>


            {/* =========================
                QUESTIONS
            ========================= */}

            <div className="questions-section">

                <p className="section-label">
                    STAY PREPARED
                </p>

                <h2>
                    Questions for Your Healthcare Provider
                </h2>

                <p>
                    Write down questions you would like to discuss
                    at your next appointment.
                </p>

                <textarea
                    value={questions}
                    onChange={(e) =>
                        setQuestions(e.target.value)
                    }
                    placeholder="Write your questions here..."
                    rows="5"
                ></textarea>

                <button
                    className="feature-btn"
                    onClick={() =>
                        setSavedQuestions(questions)
                    }
                >
                    Save Questions
                </button>

                {savedQuestions && (

                    <div className="questions-result">

                        <h3>
                            Saved Questions
                        </h3>

                        <p>
                            {savedQuestions}
                        </p>

                    </div>

                )}

            </div>


            {/* =========================
                QUESTION & ANSWER
            ========================= */}

            <div className="question-answer-section">

                <p className="section-label">
                    ASK MAMMACARE
                </p>

                <h2>
                    Pregnancy Questions & Answers
                </h2>

                <p>
                    Ask a simple pregnancy question and get an answer.
                </p>

                <input
                    type="text"
                    value={userQuestion}
                    onChange={(e) =>
                        setUserQuestion(e.target.value)
                    }
                    placeholder="Example: Why am I feeling tired?"
                />

                <button
                    className="feature-btn"
                    onClick={askQuestion}
                >
                    Ask Question
                </button>

                {answer && (

                    <div className="answer-box">

                        <h3>
                            💗 MammaCare Answer
                        </h3>

                        <p>
                            {answer}
                        </p>

                    </div>

                )}

            </div>


            {/* =========================
                IMPORTANT INFORMATION
            ========================= */}

            <div className="important-section">

                <p className="section-label">
                    IMPORTANT INFORMATION
                </p>

                <h2>
                    When to Contact Your Healthcare Provider
                </h2>

                <p>
                    If you have concerns or feel that something is
                    not right, contact your healthcare provider for advice.
                </p>

                <div className="important-grid">

                    <div className="important-card">

                        <div className="important-icon">
                            🩺
                        </div>

                        <h3>
                            Ask for Medical Advice
                        </h3>

                        <p>
                            Contact your healthcare provider when you
                            have questions or concerns about your pregnancy.
                        </p>

                    </div>

                    <div className="important-card">

                        <div className="important-icon">
                            💗
                        </div>

                        <h3>
                            Listen to Your Body
                        </h3>

                        <p>
                            Pay attention to changes in how you feel
                            and discuss concerns with your healthcare provider.
                        </p>

                    </div>

                    <div className="important-card">

                        <div className="important-icon">
                            🚨
                        </div>

                        <h3>
                            Urgent Concerns
                        </h3>

                        <p>
                            For severe or urgent symptoms, seek medical
                            care promptly.
                        </p>

                    </div>

                </div>

                <div className="medical-note">

                    <strong>
                        Important:
                    </strong>{" "}
                    MammaCare provides general pregnancy information
                    and does not replace professional medical advice.

                </div>

            </div>


            {/* =========================
                WATER REMINDER
            ========================= */}

            <div className="water-section">

                <p className="section-label">
                    DAILY WELLNESS
                </p>

                <h2>
                    Water Reminder 💧
                </h2>

                <p>
                    Keep track of the glasses of water you drink today.
                </p>

                <div className="water-counter">

                    <div className="water-icon">
                        💧
                    </div>

                    <h3>
                        {waterCount} glasses
                    </h3>

                    <p>
                        Keep drinking water throughout the day.
                    </p>

                    <div className="water-buttons">

                        <button
                            className="feature-btn"
                            onClick={() =>
                                setWaterCount(waterCount + 1)
                            }
                        >
                            + Add Glass
                        </button>

                        <button
                            className="water-reset"
                            onClick={() =>
                                setWaterCount(0)
                            }
                        >
                            Reset
                        </button>

                    </div>

                </div>

            </div>


            {/* =========================
                BABY NAMES
            ========================= */}

            <div className="names-section">

                <p className="section-label">
                    GET INSPIRED
                </p>

                <h2>
                    Baby Name Ideas 👶
                </h2>

                <p>
                    Explore some beautiful baby names for inspiration.
                </p>

                <div className="name-buttons">

                    <button
                        className="feature-btn"
                        onClick={() =>
                            setNameGender("girl")
                        }
                    >
                        Girl Names
                    </button>

                    <button
                        className="feature-btn"
                        onClick={() =>
                            setNameGender("boy")
                        }
                    >
                        Boy Names
                    </button>

                    <button
                        className="feature-btn"
                        onClick={() =>
                            setNameGender("all")
                        }
                    >
                        Show All
                    </button>

                </div>

                <div className="names-grid">

                    {(nameGender === "girl" ||
                        nameGender === "all") && (

                            <div className="name-card">

                                <h3>
                                    🌸 Girl Names
                                </h3>

                                <p>
                                    Shalom
                                </p>

                                <p>
                                    Hana
                                </p>

                                <p>
                                    Maya
                                </p>

                                <p>
                                    Liya
                                </p>

                                <p>
                                    Selam
                                </p>

                            </div>

                        )}

                    {(nameGender === "boy" ||
                        nameGender === "all") && (

                            <div className="name-card">

                                <h3>
                                    💙 Boy Names
                                </h3>

                                <p>
                                    Noah
                                </p>

                                <p>
                                    Daniel
                                </p>

                                <p>
                                    Samuel
                                </p>

                                <p>
                                    Leo
                                </p>

                                <p>
                                    David
                                </p>

                            </div>

                        )}

                </div>

            </div>


            {/* =========================
                BACK TO TOP
            ========================= */}

            <button
                className="back-to-top"
                onClick={() => {
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    });
                }}
            >
                ↑ Back to Top
            </button>


            {/* =========================
                FOOTER
            ========================= */}

            <footer>

                <h3>
                    MammaCare
                </h3>

                <p>
                    Your Worldwide Pregnancy Companion
                </p>

                <p>
                    © 2026 MammaCare. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default App;