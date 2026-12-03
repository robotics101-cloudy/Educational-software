export type LessonSeed = {
  title: string;
  objective: string;
  teachingCopy: string;
  fingerGuidance: string;
  type: "concept" | "finger drill" | "word drill" | "sentence drill" | "timed test";
  targetWpm: number;
  drills: { title: string; text: string }[];
};

export type UnitSeed = {
  title: string;
  description: string;
  lessons: LessonSeed[];
};

export const courseContent: UnitSeed[] = [
  {
    title: "Start with a steady setup",
    description: "Build a comfortable position and learn the map your hands will use.",
    lessons: [
      {
        title: "A seat for your hands",
        objective: "Set up a relaxed, repeatable typing position.",
        teachingCopy: "Good typing starts before the first key. Sit back with your feet supported, shoulders soft, and elbows near a right angle. Keep your wrists floating rather than planted. A comfortable setup lets your fingers move without asking your whole arm to do the work.",
        fingerGuidance: "Rest both hands lightly above the keyboard. Let each finger curve naturally; do not stretch to reach a key.",
        type: "concept",
        targetWpm: 5,
        drills: [
          { title: "Find your position", text: "sit tall breathe easy hands light" },
          { title: "Relax and reset", text: "soft shoulders quiet wrists curved fingers" },
          { title: "A steady start", text: "I sit tall and keep my hands relaxed." },
        ],
      },
      {
        title: "Meet the home row",
        objective: "Place your fingers on the home row without looking down.",
        teachingCopy: "The home row is your home base: A S D F under the left hand and J K L ; under the right. Your index fingers find the small raised marks on F and J. From this resting place, every other key is only a short reach away.",
        fingerGuidance: "Left pinky to A, ring to S, middle to D, index to F. Right index to J, middle to K, ring to L, pinky to semicolon. Thumbs rest near the space bar.",
        type: "finger drill",
        targetWpm: 7,
        drills: [
          { title: "Left hand home", text: "a s d f  f d s a" },
          { title: "Right hand home", text: "j k l ;  ; l k j" },
          { title: "Both hands home", text: "asdf jkl; fdsa ;lkj" },
        ],
      },
      {
        title: "Return to home",
        objective: "Return every reaching finger to its home position.",
        teachingCopy: "Keys away from home are brief visits. After a reach, bring the finger back to its home key before moving elsewhere. This reset makes your movements smaller and helps you find the next key by feel.",
        fingerGuidance: "Keep both index fingers oriented by the F and J bumps. Move only the finger that presses, then let it return.",
        type: "finger drill",
        targetWpm: 8,
        drills: [
          { title: "Left and return", text: "f d f s f a f s" },
          { title: "Right and return", text: "j k j l j ; j l" },
          { title: "Home rhythm", text: "asdf fdsa jkl; ;lkj" },
        ],
      },
    ],
  },
  {
    title: "Find the F and J anchors",
    description: "Use the tactile bumps to orient your hands and build steady index-finger control.",
    lessons: [
      {
        title: "Feel the anchors",
        objective: "Locate F and J by touch and return to them between reaches.",
        teachingCopy: "Those two small bumps are your keyboard compass. If you feel unsure, pause and find them with your index fingers instead of looking down. A calm reset is faster than a guessed keystroke.",
        fingerGuidance: "Use the left index for F and the right index for J. Keep the remaining fingers curved over their home keys.",
        type: "finger drill",
        targetWpm: 8,
        drills: [
          { title: "Anchor taps", text: "f j  j f  f j  j f" },
          { title: "Find and return", text: "f d f j k j f s f" },
          { title: "Anchored pattern", text: "fj fj jf jf  f j f j" },
        ],
      },
      {
        title: "Index-finger neighbors",
        objective: "Reach from F and J to the keys each index finger controls.",
        teachingCopy: "Your index fingers have the widest routes because they cover the keys beside the home row too. Travel a short distance, press with the correct index, and return to the anchor before the next reach.",
        fingerGuidance: "Left index reaches R, T, G, and V. Right index reaches Y, U, H, and N. Keep wrists still and fingers close to the keys.",
        type: "finger drill",
        targetWpm: 9,
        drills: [
          { title: "Left index path", text: "f r f t f g f v f" },
          { title: "Right index path", text: "j y j u j h j n j" },
          { title: "Alternating anchors", text: "r j t j g h v n f j" },
        ],
      },
      {
        title: "Anchor into words",
        objective: "Keep your index fingers accurate while typing short words.",
        teachingCopy: "Words give your fingers useful movement patterns. Let one finger press at a time; speed will follow once the path feels familiar. If a word goes wrong, pause, reset on F and J, and try it again.",
        fingerGuidance: "Let the index fingers travel to their assigned keys and return. The other fingers remain relaxed over home row.",
        type: "word drill",
        targetWpm: 10,
        drills: [
          { title: "Short words", text: "fed red jar far" },
          { title: "Anchor words", text: "fun run jump just" },
          { title: "Steady phrases", text: "find a safe path" },
        ],
      },
    ],
  },
  {
    title: "Own the full home row",
    description: "Bring all eight fingers into a reliable home-row rhythm.",
    lessons: [
      {
        title: "Left-hand home keys",
        objective: "Type A, S, D, and F with separate, relaxed fingers.",
        teachingCopy: "Each left-hand finger has one home key. Avoid sliding your whole hand along the row. Small, independent presses make letters easier to find and reduce tension over a longer session.",
        fingerGuidance: "Pinky A, ring S, middle D, index F. Keep the thumb loose above the space bar.",
        type: "finger drill",
        targetWpm: 10,
        drills: [
          { title: "One finger at a time", text: "a s d f  f d s a" },
          { title: "Left-hand patterns", text: "asdf asdf fdsa fdsa" },
          { title: "Left-hand words", text: "sad dad add sass" },
        ],
      },
      {
        title: "Right-hand home keys",
        objective: "Type J, K, L, and semicolon with the matching fingers.",
        teachingCopy: "Mirror the left-hand pattern: four fingers, four home keys. The semicolon belongs to the right pinky. Keep that pinky curved and let it move independently instead of twisting your wrist.",
        fingerGuidance: "Index J, middle K, ring L, pinky semicolon. Both index fingers stay close to their anchor bumps.",
        type: "finger drill",
        targetWpm: 11,
        drills: [
          { title: "Right-hand rhythm", text: "j k l ;  ; l k j" },
          { title: "Right-hand patterns", text: "jkl; jkl; ;lkj ;lkj" },
          { title: "Right-hand words", text: "all ask lass flask" },
        ],
      },
      {
        title: "A balanced home row",
        objective: "Coordinate both hands across the full home row.",
        teachingCopy: "A balanced rhythm alternates between hands without rushing either one. Read a little ahead, press gently, and let your hands return to their resting places after every word.",
        fingerGuidance: "Keep all fingers above their home keys and use a thumb for each space. Do not cross hands for any home-row key.",
        type: "word drill",
        targetWpm: 12,
        drills: [
          { title: "Home-row strings", text: "fall ask salad flask" },
          { title: "More home words", text: "all falls shall lass" },
          { title: "Home-row sentence", text: "a dad asks a lass" },
        ],
      },
    ],
  },
  {
    title: "Reach the top row",
    description: "Extend each finger upward while keeping your home-row bearings.",
    lessons: [
      {
        title: "Left hand moves up",
        objective: "Reach Q, W, E, and R from the left-hand home row.",
        teachingCopy: "The top-row keys sit just above the fingers that own them. Lift and reach with one finger while your hand stays centered. Bring that finger straight back to home before the next key.",
        fingerGuidance: "Left pinky Q, ring W, middle E, index R and T. Use a short upward reach, not a wrist lift.",
        type: "finger drill",
        targetWpm: 13,
        drills: [
          { title: "Up and home", text: "a q a w a e a r a" },
          { title: "Left top row", text: "q w e r  r e w q" },
          { title: "Top-row words", text: "were tree wear read" },
        ],
      },
      {
        title: "Right hand moves up",
        objective: "Reach Y, U, I, and O from the right-hand home row.",
        teachingCopy: "Use the same small reach on the right. The index finger takes Y and U, then the middle, ring, and pinky cover I, O, and P. Let the hand stay relaxed as each finger moves.",
        fingerGuidance: "Right index Y and U, middle I, ring O, pinky P. Return each finger to J, K, L, or semicolon.",
        type: "finger drill",
        targetWpm: 14,
        drills: [
          { title: "Right top-row reach", text: "j y j u j i j o j p" },
          { title: "Right top-row path", text: "y u i o p  p o i u y" },
          { title: "Top-row words", text: "you our top pilot" },
        ],
      },
      {
        title: "Top row in real words",
        objective: "Combine top-row reaches with home-row keys in familiar words.",
        teachingCopy: "Real words mix reaches and returns. Read the whole word, then let each finger make its own small trip. Accuracy is your goal; a steady pace gives your hands time to learn the map.",
        fingerGuidance: "Use the assigned finger for each top-row letter. Keep index fingers oriented by F and J whenever you pause.",
        type: "word drill",
        targetWpm: 15,
        drills: [
          { title: "Build a word set", text: "quiet power write outer" },
          { title: "Read and type", text: "type your own words" },
          { title: "Short sentence", text: "we write our own story" },
        ],
      },
    ],
  },
  {
    title: "Reach the bottom row",
    description: "Find the lower keys with light, controlled movements from home.",
    lessons: [
      {
        title: "Left hand moves down",
        objective: "Reach Z, X, C, and V with the correct left fingers.",
        teachingCopy: "The bottom row is a short downward reach. Keep your fingers curved and move only the finger you need. Return to the home row after each press so your next reach starts from a known place.",
        fingerGuidance: "Left pinky Z, ring X, middle C, index V and B. Use a gentle downward movement and return to home.",
        type: "finger drill",
        targetWpm: 16,
        drills: [
          { title: "Down and home", text: "a z a x a c a v a" },
          { title: "Left bottom row", text: "z x c v  v c x z" },
          { title: "Bottom-row words", text: "cave very exact wax" },
        ],
      },
      {
        title: "Right hand moves down",
        objective: "Reach N and M with the right index and middle fingers.",
        teachingCopy: "The right side has fewer bottom-row reaches. Let your right index move to N and your middle finger move to M. Avoid sliding your palm toward the bottom edge of the keyboard.",
        fingerGuidance: "Right index covers N; right middle covers M. Keep the other fingers lightly over the home row.",
        type: "finger drill",
        targetWpm: 17,
        drills: [
          { title: "Right bottom reach", text: "j n j m j n j m" },
          { title: "Alternate hands", text: "v n c m b n v m" },
          { title: "Bottom-row words", text: "name minimum move" },
        ],
      },
      {
        title: "All three rows",
        objective: "Move between home, top, and bottom rows without losing position.",
        teachingCopy: "Now the keyboard is one connected map. Let your hands return to home between unfamiliar reaches. A missed key is information: slow down, notice which finger moved, and try the same path again.",
        fingerGuidance: "Each finger owns a vertical column across the three letter rows. The index fingers cover the middle columns.",
        type: "word drill",
        targetWpm: 18,
        drills: [
          { title: "Mixed-key words", text: "quick brown fox jumps" },
          { title: "Reach and return", text: "move your fingers with care" },
          { title: "Row-changing sentence", text: "the quick fox jumps over a lazy dog" },
        ],
      },
    ],
  },
  {
    title: "Capitals and punctuation",
    description: "Add shifts, punctuation, and the letter pairs that appear in everyday writing.",
    lessons: [
      {
        title: "Use the shift keys",
        objective: "Type capitals with the opposite hand's Shift key.",
        teachingCopy: "To capitalize a letter, hold Shift with the hand that is not typing the letter. This keeps the typing finger free and makes the movement easier to repeat. Release Shift as soon as the capital is complete.",
        fingerGuidance: "Left Shift pairs with a right-hand letter; right Shift pairs with a left-hand letter. Do not reach for Shift with the same hand that types the capital.",
        type: "finger drill",
        targetWpm: 18,
        drills: [
          { title: "Shift one letter", text: "A S D F J K L" },
          { title: "Capital names", text: "Ada Juno Fred Kelly" },
          { title: "Capital sentence", text: "My name is Alex." },
        ],
      },
      {
        title: "Pause with punctuation",
        objective: "Type commas, periods, apostrophes, and question marks deliberately.",
        teachingCopy: "Punctuation is part of the sentence, not an obstacle at the end. Read for the punctuation mark before you reach it. Use a small pause when needed and keep the hand relaxed while the pinky reaches.",
        fingerGuidance: "The right pinky reaches for semicolon, apostrophe, and Enter. Use the left Shift for a question mark or capital when the right hand is typing.",
        type: "sentence drill",
        targetWpm: 19,
        drills: [
          { title: "Punctuation marks", text: "Wait, read; then write." },
          { title: "Questions and answers", text: "Is it ready? Yes, it is." },
          { title: "A short note", text: "It's a calm day, isn't it?" },
        ],
      },
      {
        title: "Common letter pairs",
        objective: "Type frequent bigrams smoothly without striking ahead.",
        teachingCopy: "Pairs such as th, he, in, er, and an occur constantly. Notice the direction each pair travels and let both fingers finish their own movements. Smoothness comes from consistent paths, not from mashing keys together.",
        fingerGuidance: "Keep both hands close to home. For a pair that uses both hands, let the first finger return as the next hand begins.",
        type: "word drill",
        targetWpm: 20,
        drills: [
          { title: "Pair practice", text: "the he in er an re on at" },
          { title: "Bigrams in words", text: "there their inside enter" },
          { title: "Pair-rich sentence", text: "There is time to learn another rhythm." },
        ],
      },
    ],
  },
  {
    title: "Words into sentences",
    description: "Build fluent movement with common words and short, readable sentences.",
    lessons: [
      {
        title: "Everyday words",
        objective: "Type common words with even rhythm and minimal tension.",
        teachingCopy: "Frequent words become familiar movement patterns. Look at the whole word before you type it, then keep your eyes on the text instead of your hands. Correct the next letter rather than racing to the end.",
        fingerGuidance: "Anchor on F and J during pauses. Let thumbs share the space bar naturally.",
        type: "word drill",
        targetWpm: 22,
        drills: [
          { title: "Small useful words", text: "the and for you with this" },
          { title: "Everyday actions", text: "learn make find help move" },
          { title: "Read a thought", text: "we can learn one step at a time" },
        ],
      },
      {
        title: "Read ahead one word",
        objective: "Keep a calm pace while your eyes prepare the next word.",
        teachingCopy: "Try seeing the next word while your fingers finish the current one. This tiny look-ahead reduces stop-start typing. If it feels difficult, return your attention to the current word and rebuild the habit gradually.",
        fingerGuidance: "Keep hands light and wrists free. Look at the screen, not at your fingers.",
        type: "sentence drill",
        targetWpm: 24,
        drills: [
          { title: "One clear idea", text: "A steady rhythm makes each word easier." },
          { title: "Read ahead", text: "I look at the next word while I type." },
          { title: "Connected thoughts", text: "Small steps add up when practice feels calm and regular." },
        ],
      },
      {
        title: "Short sentence flow",
        objective: "Type complete sentences with consistent spacing and punctuation.",
        teachingCopy: "Sentences ask your hands to change words, use spaces, and finish with punctuation. Give each space the same light press. A consistent pause between sentences helps your accuracy stay high.",
        fingerGuidance: "Use a thumb for each space. Reach for punctuation with a relaxed pinky; avoid lifting both hands.",
        type: "sentence drill",
        targetWpm: 26,
        drills: [
          { title: "One sentence", text: "Practice makes a new skill feel natural." },
          { title: "Two short thoughts", text: "My hands stay relaxed. My eyes stay on the page." },
          { title: "A longer line", text: "I type with care, read one word ahead, and let a steady rhythm grow." },
        ],
      },
    ],
  },
  {
    title: "Numbers and symbols",
    description: "Reach beyond the letter keys for everyday numbers and common symbols.",
    lessons: [
      {
        title: "The number row",
        objective: "Reach number keys with the finger above each column.",
        teachingCopy: "The number row is farther away, so move from the knuckle without stretching the wrist. Return to home after each reach. Take your time: numbers are easier when each movement is deliberate.",
        fingerGuidance: "Use the finger in the column below the number. Index fingers cover the central keys; pinkies reach the outside keys.",
        type: "finger drill",
        targetWpm: 20,
        drills: [
          { title: "Count with care", text: "1 2 3 4 5 6 7 8 9 0" },
          { title: "Short sequences", text: "12 34 56 78 90 09 87 65" },
          { title: "Numbers in context", text: "room 4 bus 12 page 30" },
        ],
      },
      {
        title: "Symbols in context",
        objective: "Type common symbols using the matching Shift combination.",
        teachingCopy: "Symbols share number-row keys and use Shift. Look at the symbol first, find its key, then use the opposite hand for Shift whenever possible. Accuracy matters more than speed on an unfamiliar combination.",
        fingerGuidance: "Reach to the symbol's number-row key with its column finger. Hold the opposite Shift key, then release both smoothly.",
        type: "finger drill",
        targetWpm: 20,
        drills: [
          { title: "Everyday marks", text: "! @ # $ % &" },
          { title: "Math and labels", text: "2 + 3 = 5; 8 - 1 = 7" },
          { title: "A small total", text: "Price: $12.50 (tax included)." },
        ],
      },
      {
        title: "Dates and details",
        objective: "Mix numbers, punctuation, and words in practical text.",
        teachingCopy: "Real messages mix several key groups. Scan the whole line for numbers and symbols before you begin. Give each key its correct finger and let your hands return to a relaxed home position between groups.",
        fingerGuidance: "Use opposite-hand Shift for capitals and symbols. Keep your index fingers near F and J as you move between number and letter rows.",
        type: "sentence drill",
        targetWpm: 22,
        drills: [
          { title: "A date", text: "Meet on 12/24 at 3:15." },
          { title: "A quick calculation", text: "There are 6 boxes with 4 pens each: 24 pens." },
          { title: "A useful detail", text: "Order #18 is ready; the total is $42.00." },
        ],
      },
    ],
  },
  {
    title: "Accuracy before speed",
    description: "Use measured timed practice to make accurate typing your reliable default.",
    lessons: [
      {
        title: "A clean first pass",
        objective: "Finish a short passage with at least 95% accuracy.",
        teachingCopy: "Accuracy is the foundation of useful speed. Settle into a pace where you can notice each letter. If you make a mistake, recover calmly and keep reading; one error does not decide the whole attempt.",
        fingerGuidance: "Use the right finger for each key and keep your gaze on the passage. Breathe naturally instead of holding tension.",
        type: "timed test",
        targetWpm: 24,
        drills: [
          { title: "Warm-up", text: "A quiet start gives my hands time to settle." },
          { title: "Accuracy pass", text: "I choose the right key and keep a comfortable pace." },
          { title: "Timed passage", text: "Clear typing comes from small, accurate movements. I read the words, trust my hands, and keep a steady rhythm from the first line to the last." },
        ],
      },
      {
        title: "Build a steady rhythm",
        objective: "Maintain even keystrokes through a longer passage.",
        teachingCopy: "A steady rhythm is easier to sustain than short bursts of speed. Let difficult words take the time they need, then return to your comfortable pace. Track how accuracy feels, not only the number on the timer.",
        fingerGuidance: "Keep the shoulders relaxed, use light presses, and pause briefly between thoughts if your hands tense.",
        type: "timed test",
        targetWpm: 28,
        drills: [
          { title: "Find the beat", text: "one small step then another" },
          { title: "Keep it even", text: "I let each word arrive at a steady pace." },
          { title: "Rhythm passage", text: "A dependable rhythm is not a race. I give each letter a clear press, recover from small mistakes, and keep moving through the sentence with care." },
        ],
      },
      {
        title: "Stretch without strain",
        objective: "Increase pace gradually while preserving at least 95% accuracy.",
        teachingCopy: "Only stretch your pace when your current one feels controlled. Aim a little faster for one passage, then return to a comfortable pace. If errors climb, slow down: quality practice teaches more than a rushed score.",
        fingerGuidance: "Keep fingers low and close to the keys. Never trade a relaxed posture for a temporary speed increase.",
        type: "timed test",
        targetWpm: 32,
        drills: [
          { title: "Comfortable pace", text: "Accuracy keeps my practice useful." },
          { title: "Gentle stretch", text: "I can move a little faster and stay relaxed." },
          { title: "Pace passage", text: "Good typing balances clear movements with a thoughtful pace. I stretch only a little beyond what feels easy, and I return to accuracy whenever my hands become tense." },
        ],
      },
    ],
  },
  {
    title: "Your next 40 words",
    description: "Bring your skills together in a final assessment and make a plan for what comes next.",
    lessons: [
      {
        title: "Full-keyboard check",
        objective: "Use the complete keyboard map confidently in connected text.",
        teachingCopy: "This check combines letters, capitals, punctuation, and numbers. Treat it as a chance to notice what already feels natural. A deliberate reset is always available when a key surprises you.",
        fingerGuidance: "Return to F and J between uncertain reaches. Use opposite-hand Shift, relaxed thumbs, and short movements across every row.",
        type: "timed test",
        targetWpm: 34,
        drills: [
          { title: "Complete warm-up", text: "Home, top, and bottom rows all belong to my hands." },
          { title: "Practical line", text: "On May 12, I wrote 3 clear notes and felt steady." },
          { title: "Full-keyboard check", text: "At 9:30, Jamie's group met in room 14. They shared a clear plan, asked good questions, and finished with time to spare." },
        ],
      },
      {
        title: "The 40 WPM assessment",
        objective: "Practice a realistic passage with a 40 WPM goal and 95% accuracy target.",
        teachingCopy: "Forty words per minute is a direction to work toward, not a reason to rush. Focus on clean, even typing throughout this assessment. Your best next step is a repeatable practice habit, not one perfect run.",
        fingerGuidance: "Use every finger, keep eyes on the text, and breathe normally. If accuracy falls, let your pace come down.",
        type: "timed test",
        targetWpm: 40,
        drills: [
          { title: "Set your focus", text: "I type accurately before I ask for more speed." },
          { title: "Read the whole thought", text: "A good practice session is calm, clear, and consistent." },
          { title: "40 WPM assessment", text: "Typing becomes easier when practice is regular and thoughtful. I keep my hands relaxed, look ahead to the next word, and give every letter a clear press. Forty words per minute is a goal I can approach one accurate moment at a time." },
        ],
      },
      {
        title: "Make a practice plan",
        objective: "Choose a sustainable routine for continued improvement.",
        teachingCopy: "A few focused minutes each day can build a durable skill. Begin with a warm-up, practice your least accurate keys, and finish with one piece of text you enjoy. Review your progress weekly and adjust the target when accuracy stays high.",
        fingerGuidance: "Start every session by finding the F and J bumps. Keep your posture comfortable and stop briefly if your hands feel tired.",
        type: "concept",
        targetWpm: 40,
        drills: [
          { title: "Your daily routine", text: "warm up practice rest review" },
          { title: "Keep your promise", text: "Ten calm minutes each day is a plan I can keep." },
          { title: "Next steps", text: "I will practice a little each day, focus on the keys I miss, and celebrate steady progress. My hands are learning a skill that will serve me for years." },
        ],
      },
    ],
  },
];
