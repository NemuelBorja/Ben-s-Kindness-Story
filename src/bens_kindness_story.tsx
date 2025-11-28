import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Book,
  Heart,
  Church,
  User,
  Gift,
  Sparkles,
} from "lucide-react";

import chruchFront from "./assets/background/a_bright_colorful_cartoon_illustration_.jpg";
import hospital from "./assets/background/a_clean_friendly_cartoon_clinic_interio.jpg";
import chruchBack from "./assets/background/a_colorful_cartoon_exterior_scene_of_the.jpg";
import street from "./assets/background/a_colorful_cartoon_street_scene_in_a_sma.jpg";
import room from "./assets/background/a_cozy_colorful_cartoon_living_room_wit.jpg";
import chruchInterior from "./assets/background/a_warm_cartoon_illustration_of_a_church_.jpg";
import end from "./assets/background/a_bright_cartoon_background_showing_sun_.jpg";

import benImage from "./assets/character/ben.png";
import friendImage from "./assets/character/friend.png";
import lolaImage from "./assets/character/lola.png";
import mamaImage from "./assets/character/mama.png";
import nurseImage from "./assets/character/nurse.png";

const BensKindnessStory = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showGlossary, setShowGlossary] = useState(false);
  const [lolaHelped, setLolaHelped] = useState(false);
  const [sandwichGiven, setSandwichGiven] = useState(false);
  const [letterClicked, setLetterClicked] = useState(false);
  const [clickedBalloons, setClickedBalloons] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [sandwichPos, setSandwichPos] = useState({ x: 0, y: 0 });

  // Reset interactive states when changing pages
  useEffect(() => {
    if (currentPage !== 5) {
      setLolaHelped(false);
    }
    if (currentPage !== 6) {
      setSandwichGiven(false);
      setSandwichPos({ x: 0, y: 0 });
    }
    if (currentPage !== 12) {
      setLetterClicked(false);
    }
  }, [currentPage]);

  type PageData = {
    title: string;
    subtitle?: string;
    content: string;
    icon?: React.ReactNode;
    interactive?: string; // e.g., "sandwich", "letter", "balloons"
    characters?: CharacterData[];
    highlight?: string[];
    message?: string;
    type?: "cover" | "conclusion" | "glossary";
    values?: string;
  };

  type PositionType = "center" | "left" | "right" | "center-left";

  type CharacterData = {
    type: "ben" | "mama" | "lola" | "nurse" | "friend";
    position?: PositionType;
    isHelped?: boolean;
    interactive?: boolean;
  };

  const pages: PageData[] = [
    {
      title: "Ben's Kindness",
      subtitle: "A Story of Faith and Service",
      content:
        "Setting: Our Lady of the Holy Rosary Parish, Maysan, Valenzuela City",
      values: "Core Values: Maka-Diyos (Faith) and Makatao (Service)",
      type: "cover",
      characters: [],
    },
    {
      title: "Glossary",
      subtitle: "Important Words from Ben's Story",
      content: "",
      type: "glossary",
      characters: [],
    },
    {
      title: "The Foundation of Kindness",
      subtitle: "Ben's Home Parish",
      content:
        "Meet Ben, a 10-year-old altar server. He loves to serve at the big church in his city: Our Lady of the Holy Rosary Parish in Maysan, Valenzuela City. His house is only a short walk from the church.",
      icon: <Church className="w-16 h-16" />,
      characters: [{ type: "ben", position: "center" }],
    },
    {
      title: "Mama's Rule",
      content:
        'Ben serves willingly because of his Mama. His Mama always told him: "If you can do anything to help, small or big, help! Because one way or another, it can give change and make an impact." Ben wants to be the best helper he can be.',
      icon: <Heart className="w-16 h-16" />,
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "right" },
      ],
    },
    {
      title: "The Quiet Discovery",
      content:
        "After the mass was finished, Ben saw an old woman sitting by the side of the church wall. She looked thin and tired.",
      icon: <User className="w-16 h-16" />,
      characters: [{ type: "ben", position: "center" }],
    },
    {
      title: "The First Act of Service",
      subtitle: "Meeting Lola Elena",
      content:
        'Ben went up to her. He asked her name. "Lola Elena," she whispered. She looked very dirty and .',
      highlight: ["dirty - Not clean", " - very hungry"],
      interactive: "lola",
      characters: [
        { type: "ben", position: "left" },
        { type: "lola", position: "right", interactive: true },
      ],
    },
    {
      title: "Sharing the Blessing",
      content:
        "Ben had his favorite sandwich—the one his Mama always packed for him. He knew Lola Elena needed it more. He knelt and kindly offered the food. Lola Elena ate thankfully. Ben felt a deep joy in his heart.",
      icon: <Heart className="w-16 h-16" />,
      interactive: "sandwich",
      characters: [
        { type: "ben", position: "left" },
        { type: "lola", position: "right", isHelped: true },
      ],
    },
    {
      title: "The Unfinished Job",
      content:
        'The next morning, Ben went to the church early (Not late) to clean the altar. He saw Lola Elena again. She was shivering and looked very sick. Ben wondered, "Why is she still here? Didn\'t she go home?" He knew she needed real help.',
      highlight: ["early - Not late"],
      characters: [
        { type: "ben", position: "left" },
        { type: "lola", position: "right" },
      ],
    },
    {
      title: "The Final Act of Kindness",
      subtitle: "Seeking the Bigger Help",
      content:
        "He ran home and told his Mother everything. His Mother agreed at once. They had a responsibility to seek proper help.",
      icon: <Heart className="w-16 h-16" />,
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "right" },
      ],
    },
    {
      title: "The Journey to the Clinic",
      content:
        "Ben and his Mother rushed back to the church. They gently helped Lola Elena stand. They immediately got into a tricycle and drove to the Maysan Health Center. Ben was determined to be her lifesaver.",
      highlight: ["Health Center - compound word", "lifesaver - compound word"],
      interactive: "tricycle",
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "center-left" },
        { type: "lola", position: "right" },
      ],
    },
    {
      title: "The Medical Care",
      content:
        "At the clinic, while Lola Elena received treatment, Ben quietly prayed for her full recovery. The nurse praised his courage and Lola Elena, smiling softly, told him she felt better all thanks to his support.",
      highlight: ["better - Not worse"],
      characters: [
        { type: "ben", position: "left" },
        { type: "lola", position: "center" },
        { type: "nurse", position: "right" },
      ],
    },
    {
      title: "Contacting the Family",
      content:
        "Ben and his Mom worked with the nurse to call Lola Elena's family. They knew the service was uncompleted until Lola Elena was safe with her loved ones.",
      highlight: ["uncompleted - prefix un-"],
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "center" },
        { type: "nurse", position: "right" },
      ],
    },
    {
      title: "The Climax",
      subtitle: "The Letter Arrives",
      content:
        "A week later, Ben was back at the altar, cleaning the holy space. His friend gave him a letter. At that moment, his Mama walked into the church.",
      highlight: ["cleaning - root: clean"],
      interactive: "letter",
      characters: [
        { type: "ben", position: "center" },
        { type: "friend", position: "left" },
      ],
    },
    {
      title: "Reading the Message",
      content:
        "Ben opened the letter right away. It was from Lola Elena! She wrote that she was strong now and safely back with her family. Ben immediately showed the letter to his Mama.",
      icon: <Book className="w-16 h-16" />,
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "right" },
      ],
    },
    {
      title: "Mama's Pride",
      content:
        'His Mama smiled widely. She hugged him right there at the foot of the altar. She said, "See, Ben? Your love for serving is powerful because you made a meaningful impact."',
      icon: <Heart className="w-16 h-16" />,
      characters: [
        { type: "ben", position: "left" },
        { type: "mama", position: "right" },
      ],
    },
    {
      title: "The Reward",
      content:
        "Lola Elena's letter closed with the hope that Ben would continue to help many more people, making the world shine like sunshine. Ben looked at his Mama and felt his greatest reward.",
      message:
        '"Our love for God is always seen in our kindness to every single person."',
      highlight: ["sunshine - compound word"],
      type: "conclusion",
      characters: [
        { type: "ben", position: "center" },
        { type: "mama", position: "left" },
        { type: "lola", position: "right", isHelped: true },
      ],
    },
  ];

  const glossary = [
    {
      term: "Famished",
      definition:
        "Example Clue - She looked pale and weak, so Ben shared his food, showing she was extremely hungry.",
    },
    {
      term: "Gently",
      definition:
        "Affixation (Suffix) - Ben gently guided Lola Elena to her seat, showing soft and careful movement.",
    },
    {
      term: "Health Center",
      definition:
        "Compounding - They hurried to the Maysan Health Center, the small clinic in their area.",
    },
    {
      term: "Helper",
      definition:
        "Affixation (Suffix) - A helper is someone who assists or lends support.",
    },
    {
      term: "Immediately",
      definition:
        "Affixation (Suffix) - They immediately called for a tricycle, meaning they acted right away.",
    },
    {
      term: "Kindly",
      definition:
        "Affixation (Suffix) - Ben kindly offered the food, showing kindness in his actions.",
    },
    {
      term: "Lifesaver",
      definition:
        "Compounding - Ben wanted to be her lifesaver-someone who saves a life.",
    },
    {
      term: "Mama",
      definition:
        "Reduplication - 'Mama' is formed by repeating similar sounds and refers to one's mother.",
    },
    {
      term: "Meaningful",
      definition:
        "Affixation (Suffix) - Your gesture made a meaningful impact-something full of meaning.",
    },
    {
      term: "Powerful",
      definition:
        "Affixation (Suffix) - His desire to serve was powerful, showing strong dedication.",
    },
    {
      term: "Quietly",
      definition:
        "Affixation (Suffix) - Ben prayed quietly, meaning in a calm or silent manner.",
    },
    {
      term: "Recovery",
      definition:
        "Affixation (Suffix) - They prayed for her recovery-the process of getting better.",
    },
    {
      term: "Responsibility",
      definition:
        "Affixation (Suffix) - They felt a responsibility to bring her to proper care.",
    },
    {
      term: "Safely",
      definition:
        "Affixation (Suffix) - She was brought safely back to her family, meaning without harm.",
    },
    {
      term: "Shivering",
      definition:
        "Affixation (Suffix: -ing) - She was shivering and looked very sick, meaning she was trembling because of cold or illness.",
    },
    {
      term: "Sunshine",
      definition:
        "Compounding - Sunshine means the warm, bright light from the sun.",
    },
    {
      term: "Thankfully",
      definition:
        "Affixation (Suffix) - She ate thankfully, meaning with gratitude.",
    },
    {
      term: "Uncompleted",
      definition:
        "Affixation (Prefix) - The task remained uncompleted-not finished.",
    },
    {
      term: "Willingly",
      definition:
        "Affixation (Suffix) - Ben served willingly, meaning with readiness and a positive attitude.",
    },

    // { term: "Helper", definition: "Root word: help" },
    // { term: "Dirty", definition: "Antonym: Not clean" },
    // { term: "", definition: "Synonym: Very hungry" },
    // { term: "Thankfully", definition: "Root word: thank" },
    // { term: "Early", definition: "Antonym: Not late" },
    // { term: "Health Center", definition: "Compound word" },
    // { term: "Lifesaver", definition: "Compound word" },
    // { term: "Better", definition: "Antonym: Not worse" },
    // { term: "Uncompleted", definition: "Prefix: un-" },
    // { term: "Cleaning", definition: "Root word: clean" },
    // { term: "Sunshine", definition: "Compound word" },
  ];

  const currentAudio = useRef<HTMLAudioElement | null>(null);

  const nextPage = () => {
    // Stop previous audio if any
    if (currentAudio.current) {
      currentAudio.current.pause();
      currentAudio.current.currentTime = 0;
    }

    // Go to next page
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);

      // Play new audio only if next page is not glossary
      if (pages[currentPage + 1].type !== "glossary") {
        // Adjust index to skip glossary (page 1 is glossary, so page 2 uses pageVoices[0])
        const audioIndex = currentPage + 1 > 1 ? currentPage : currentPage + 1;
        const audio = new Audio(pageVoices[audioIndex - 1]);
        audio.play();
        currentAudio.current = audio;
      }
    }
  };

  const prevPage = () => {
    // Stop previous audio if any
    if (currentAudio.current) {
      currentAudio.current.pause();
      currentAudio.current.currentTime = 0;
    }

    // Go to previous page
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);

      // Play new audio only if previous page is not glossary
      if (pages[currentPage - 1].type !== "glossary") {
        // Adjust index to skip glossary
        const audioIndex =
          currentPage - 1 > 1 ? currentPage - 2 : currentPage - 1;
        const audio = new Audio(pageVoices[audioIndex - 1]);
        audio.play();
        currentAudio.current = audio;
      }
    }
  };

  const handleLolaClick = () => {
    // Play new audio
    const audio = new Audio("audio/Thank you_p5.wav");
    audio.play();

    setLolaHelped(true);
  };

  const handleSandwichClick = () => {
    setSandwichGiven(true);
  };

  const handleSandwichDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true);
  };

  const handleSandwichDrag = (e: React.DragEvent<HTMLDivElement>) => {
    if (isDragging && e.clientX && e.clientY) {
      setSandwichPos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleSandwichDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(false);
    // Check if dragged to the right side of the screen (where Lola is)
    const screenWidth = window.innerWidth;
    if (e.clientX > screenWidth * 0.6) {
      setSandwichGiven(true);
      const audio = new Audio("audio/eating.mp3");
      audio.play();
      currentAudio.current = audio;
    } else {
      // Reset position if not dragged to Lola
      setSandwichPos({ x: 0, y: 0 });
    }
  };

  const handleLetterClick = () => {
    const audio = new Audio("audio/letter_p12.wav");
    audio.play();

    setLolaHelped(true);
    setLetterClicked(true);
  };

  const handleBalloonClick = (index: number) => {
    if (!clickedBalloons.includes(index)) {
      setClickedBalloons([...clickedBalloons, index]);
    }
  };

  const getBackgroundColor = (index: number) => {
    const backgrounds = [
      chruchFront,
      chruchInterior,
      chruchInterior,
      room,
      chruchInterior,
      chruchBack,
      chruchBack,
      chruchInterior,
      room,
      street,
      hospital,
      chruchInterior,
      chruchInterior,
      chruchInterior,
      chruchInterior,
      end,
    ];
    return backgrounds[index % backgrounds.length];
  };

  const CharacterBen = ({ position = "center" }: CharacterData) => {
    const positionClasses = {
      center: "left-1/2 -translate-x-1/2",
      left: "left-1/4",
      right: "right-1/4",
      "center-left": "left-1/3",
    };

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/3 ${positionClasses[position]} transition-all duration-500 z-20`}
      >
        <img
          src={benImage}
          alt="Ben character"
          className="w-60 h-100 object-contain drop-shadow-2xl"
        />
      </div>
    );
  };

  const CharacterMama = ({ position = "right" }: CharacterData) => {
    const positionClasses = {
      left: "left-1/4",
      right: "right-1/4",
      center: "left-1/2 -translate-x-1/2",
      "center-left": "left-1/3",
    };

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/2 ${positionClasses[position]} transition-all duration-500 z-15`}
      >
        <img
          src={mamaImage}
          alt="Mama character"
          className="w-60 h-100 object-contain drop-shadow-2xl"
        />
      </div>
    );
  };

  const CharacterLola = ({
    position = "right",
    isHelped = false,
    interactive = false,
  }: CharacterData) => {
    const positionClasses = {
      left: "left-1/4",
      right: "right-1/4",
      center: "left-1/2 -translate-x-1/2",
      "center-left": "left-1/3",
    };

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/3 ${
          positionClasses[position]
        } transition-all duration-500 z-20 ${
          interactive ? "cursor-pointer" : ""
        }`}
        onClick={interactive ? handleLolaClick : undefined}
      >
        <div className="relative">
          <img
            src={lolaImage}
            alt="Lola Elena character"
            className="w-40 h-100 object-contain drop-shadow-2xl"
          />
          {interactive && !lolaHelped && (
            <div className="absolute -top-16 left-1/2 left-1/2 transform -translate-x-1/2 translate-y-8 bg-white px-3 py-2 rounded-lg shadow-lg animate-pulse">
              <p className="text-xs font-semibold whitespace-nowrap">
                Click to help!
              </p>
            </div>
          )}
          {interactive && lolaHelped && (
            <div className="absolute -top-16 left-1/2 left-1/2 transform -translate-x-1/2 translate-y-8 bg-green-500 text-white px-3 py-2 rounded-lg shadow-lg">
              <p className="text-xs font-semibold whitespace-nowrap">
                Thank you! ❤️
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const CharacterNurse = ({ position = "right" }: CharacterData) => {
    const positionClasses = {
      left: "left-1/4",
      right: "right-1/4",
      center: "left-1/2 -translate-x-1/2",
      "center-left": "left-1/3",
    };

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/2 ${positionClasses[position]} transition-all duration-500 z-20`}
      >
        <img
          src={nurseImage}
          alt="Nurse character"
          className="w-43 h-100 object-contain drop-shadow-2xl"
        />
      </div>
    );
  };

  const CharacterFriend = ({ position = "left" }: CharacterData) => {
    const positionClasses = {
      left: "left-1/4",
      right: "right-1/4",
      center: "left-1/2 -translate-x-1/2",
      "center-left": "left-1/3",
    };

    return (
      <div
        className={`absolute top-1/2 -translate-y-1/3 ${positionClasses[position]} transition-all duration-500 z-20`}
      >
        <img
          src={friendImage}
          alt="Friend character"
          className="w-43 h-100 object-contain drop-shadow-2xl"
        />
      </div>
    );
  };

  const pageVoices = [
    "audio/page2.wav",
    "audio/page3.wav",
    "audio/page4.wav",
    "audio/page5.wav",
    "audio/page6.wav",
    "audio/page7.wav",
    "audio/page8.wav",
    "audio/page9.wav",
    "audio/page10.wav",
    "audio/page11.wav",
    "audio/page12.wav",
    "audio/page13.wav",
    "audio/page14.wav",
    "audio/page15.wav",
  ];

  const currentPageData = pages[currentPage];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-sky-100 to-blue-200 overflow-hidden">
      {showGlossary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl"
            style={{
              maxHeight: "80vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div className="flex justify-between items-center p-6 md:p-8 border-b flex-shrink-0">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-600">
                Glossary of Terms
              </h2>
              <button
                onClick={() => setShowGlossary(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl flex-shrink-0 ml-4"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto p-6 md:p-8" style={{ flex: 1 }}>
              <div className="grid gap-4">
                {glossary.map((item, idx) => (
                  <div
                    key={idx}
                    className="border-l-4 border-blue-400 pl-4 py-2"
                  >
                    <h3 className="font-bold text-base md:text-lg text-gray-800">
                      {item.term}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="h-full flex flex-col">
        <div className="absolute top-0 left-0 right-0 z-40 p-4 flex justify-between items-center">
          <button
            onClick={() => setCurrentPage(0)}
            className="flex items-center gap-2 bg-white bg-opacity-90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Home className="w-5 h-5" />
            <span className="font-semibold">Home</span>
          </button>
          <button
            onClick={() => setShowGlossary(true)}
            className="flex items-center gap-2 bg-white bg-opacity-90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Book className="w-5 h-5" />
            <span className="font-semibold">Glossary</span>
          </button>
        </div>

        <div
          className="flex-1 transition-all duration-700 relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${getBackgroundColor(currentPage)})` }}
        >
          {currentPageData.type === "cover" ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-white p-8 relative">
              <div className="absolute top-20 left-10 animate-bounce">
                <Gift className="w-16 h-16 text-yellow-300 opacity-70" />
              </div>
              <div className="absolute bottom-20 right-10 animate-bounce delay-100">
                <Sparkles className="w-16 h-16 text-pink-300 opacity-70" />
              </div>

              {/* Dark overlay wrapper starts here */}
              <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-3xl p-8 max-w-4xl">
                <Church className="w-32 h-32 mb-6 animate-pulse drop-shadow-2xl text-white mx-auto" />
                <h1 className="text-6xl md:text-7xl font-bold mb-4 drop-shadow-2xl text-white">
                  {currentPageData.title}
                </h1>
                <p className="text-3xl md:text-4xl mb-6 drop-shadow-lg text-white">
                  {currentPageData.subtitle}
                </p>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 mt-4 max-w-2xl">
                  <p className="text-xl mb-3 text-white">
                    {currentPageData.content}
                  </p>
                  <p className="text-lg font-semibold text-white">
                    {currentPageData.values}
                  </p>
                </div>
              </div>
              {/* Dark overlay wrapper ends here */}

              <button
                onClick={nextPage}
                className="mt-8 bg-white text-blue-600 px-10 py-5 rounded-full font-bold text-2xl shadow-2xl hover:shadow-xl transition-all hover:scale-110"
              >
                Start Reading →
              </button>
            </div>
          ) : currentPageData.type === "glossary" ? (
            <div className="h-full flex flex-col text-white p-8 relative overflow-y-auto">
              <div className="absolute top-20 left-10 animate-bounce">
                <Sparkles className="w-16 h-16 text-yellow-300 opacity-70" />
              </div>
              <div className="absolute bottom-20 right-10 animate-bounce delay-100">
                <Sparkles className="w-16 h-16 text-pink-300 opacity-70" />
              </div>

              {/* Dark overlay wrapper starts here */}
              <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-3xl p-8 w-full max-w-6xl mx-auto my-auto overflow-y-auto max-h-[90%]">
                <div className="text-center mb-8">
                  <h1 className="text-5xl md:text-6xl font-bold mb-3 drop-shadow-2xl text-white">
                    {currentPageData.title || "Glossary"}
                  </h1>
                  {currentPageData.subtitle && (
                    <p className="text-2xl drop-shadow-lg text-white opacity-90">
                      {currentPageData.subtitle}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {glossary.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-5 hover:bg-opacity-30 transition-all"
                    >
                      <h3 className="text-xl font-bold mb-2 text-yellow-300">
                        {item.term}
                      </h3>
                      <p className="text-base leading-relaxed text-white">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Dark overlay wrapper ends here */}
            </div>
          ) : (
            <div className="h-full flex flex-col p-8 relative">
              {currentPageData.characters &&
                currentPageData.characters.map((char, idx) => {
                  if (char.type === "ben") {
                    return (
                      <CharacterBen
                        key={idx}
                        position={char.position}
                        type={"ben"}
                      />
                    );
                  } else if (char.type === "mama") {
                    return (
                      <CharacterMama
                        key={idx}
                        position={char.position}
                        type={"ben"}
                      />
                    );
                  } else if (char.type === "lola") {
                    return (
                      <CharacterLola
                        key={idx}
                        position={char.position}
                        isHelped={char.isHelped}
                        interactive={char.interactive}
                        type={"ben"}
                      />
                    );
                  } else if (char.type === "nurse") {
                    return (
                      <CharacterNurse
                        key={idx}
                        position={char.position}
                        type={"ben"}
                      />
                    );
                  } else if (char.type === "friend") {
                    return (
                      <CharacterFriend
                        key={idx}
                        position={char.position}
                        type={"ben"}
                      />
                    );
                  }
                  return null;
                })}

              {currentPageData.interactive === "balloons" && (
                <div className="absolute top-20 right-10 flex gap-4">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      onClick={() => handleBalloonClick(idx)}
                      className={`cursor-pointer transition-all duration-500 ${
                        clickedBalloons.includes(idx)
                          ? "scale-0 opacity-0"
                          : "hover:scale-110"
                      }`}
                    >
                      <div
                        className={`w-16 h-20 rounded-full shadow-lg ${
                          [
                            "bg-red-400",
                            "bg-blue-400",
                            "bg-yellow-400",
                            "bg-pink-400",
                          ][idx]
                        }`}
                      >
                        <div className="w-1 h-12 bg-gray-800 mx-auto"></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentPageData.interactive === "sandwich" && (
                <div className="absolute top-1/2 left-1/3 transform -translate-x-5 -translate-x-1/2 z-50">
                  {!sandwichGiven && (
                    <>
                      <div
                        draggable
                        onDragStart={handleSandwichDragStart}
                        onDrag={handleSandwichDrag}
                        onDragEnd={handleSandwichDragEnd}
                        className="cursor-grab active:cursor-grabbing transition-all duration-300 hover:scale-110"
                        style={
                          isDragging && sandwichPos.x
                            ? {
                                position: "fixed",
                                left: `${sandwichPos.x}px`,
                                top: `${sandwichPos.y}px`,
                                transform: "translate(-50%, -50%)",
                              }
                            : {}
                        }
                      >
                        <div className="text-8xl drop-shadow-2xl">🥪</div>
                      </div>
                      <div className="mt-4 bg-white px-4 py-2 rounded-lg shadow-lg text-center">
                        <p className="text-sm font-semibold">
                          Drag sandwich to Lola Elena
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}

              {currentPageData.interactive === "tricycle" && (
                <div className="absolute bottom-28 left-1/4">
                  <div className="text-8xl transform hover:translate-x-4 transition-all cursor-pointer">
                    🛺
                  </div>
                </div>
              )}

              {currentPageData.interactive === "letter" && (
                <div className="absolute top-1/3 right-1/4">
                  <div
                    onClick={handleLetterClick}
                    className={`cursor-pointer transition-all duration-500 ${
                      letterClicked ? "rotate-12 scale-110" : "hover:scale-110"
                    }`}
                  >
                    <div className="text-9xl drop-shadow-2xl">✉️</div>
                    {!letterClicked && (
                      <div className="mt-4 bg-white px-4 py-2 rounded-lg shadow-lg text-center">
                        <p className="text-sm font-semibold">
                          Click to open letter
                        </p>
                      </div>
                    )}
                    {letterClicked && (
                      <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-yellow-100 p-6 rounded-lg shadow-2xl border-2 border-yellow-400 w-64">
                        <p className="text-sm">
                          Dear Ben, Thank you for your kindness! - Lola Elena
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="absolute bottom-8 left-8 right-8 bg-white bg-opacity-85 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 max-h-[35vh] overflow-y-auto z-30">
                <div className="flex items-center gap-4 mb-4">
                  {currentPageData.icon && (
                    <div className="text-blue-500 flex-shrink-0">
                      {currentPageData.icon}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                      {currentPageData.title}
                    </h2>
                    {currentPageData.subtitle && (
                      <h3 className="text-lg md:text-xl text-gray-600">
                        {currentPageData.subtitle}
                      </h3>
                    )}
                  </div>
                </div>

                <p className="text-lg md:text-xl leading-relaxed text-gray-800 mb-4">
                  {currentPageData.content}
                </p>

                {currentPageData.message && (
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded mt-4">
                    <p className="text-lg md:text-xl font-semibold text-blue-800 italic">
                      {currentPageData.message}
                    </p>
                  </div>
                )}

                {currentPageData.highlight && (
                  <div className="mt-4 bg-yellow-50 rounded-lg p-4">
                    <p className="text-sm font-semibold text-yellow-800 mb-2">
                      💡 Learn:
                    </p>
                    {currentPageData.highlight.map((item, idx) => (
                      <p key={idx} className="text-sm text-yellow-900">
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm px-4 md:px-8 py-4 flex justify-between items-center shadow-lg z-40">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold transition-all ${
              currentPage === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 shadow-lg"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden md:inline">Previous</span>
          </button>

          <div className="text-center">
            <span className="text-xs md:text-sm text-gray-600 font-semibold">
              Page {currentPage + 1} of {pages.length}
            </span>
            <div className="flex gap-1 mt-2 justify-center">
              {pages.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer hover:scale-125 ${
                    idx === currentPage ? "bg-blue-500 w-8" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={nextPage}
            disabled={
              currentPage === pages.length - 1 ||
              (currentPage === 5 && !lolaHelped) ||
              (currentPage === 6 && !sandwichGiven)
            }
            className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold transition-all ${
              currentPage === pages.length - 1 ||
              (currentPage === 5 && !lolaHelped) ||
              (currentPage === 6 && !sandwichGiven)
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 shadow-lg"
            }`}
          >
            <span className="hidden md:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BensKindnessStory;
