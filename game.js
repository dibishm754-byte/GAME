(() => {
  const canvas = document.getElementById('game-canvas');
  const context = canvas.getContext('2d');
  const stage = document.querySelector('.game-stage');
  const introCard = document.getElementById('intro-card');
  const startButton = document.getElementById('start-button');
  const objective = document.getElementById('objective');
  const objectiveText = document.getElementById('objective-text');
  const lessonCard = document.getElementById('lesson-card');
  const lessonClose = document.getElementById('lesson-close');
  const lessonDone = document.getElementById('lesson-done');
  const interactionHint = document.getElementById('interaction-hint');
  const mobileControls = document.getElementById('mobile-controls');
  const progressText = document.getElementById('progress-text');
  const helpButton = document.getElementById('help-button');
  const toast = document.getElementById('toast');
  const levelLabel = document.getElementById('level-label');
  const levelSubtitle = document.getElementById('level-subtitle');
  const phaseLabel = document.getElementById('phase-label');
  const siteLabel = document.getElementById('site-label');
  const sceneLocation = document.getElementById('scene-location');
  const lessonEyebrow = document.getElementById('lesson-eyebrow');
  const lessonTitle = document.getElementById('lesson-title');
  const lessonDescription = document.getElementById('lesson-description');
  const lessonSubhead = document.getElementById('lesson-subhead');
  const lessonDetail = document.getElementById('lesson-detail');
  const timedChallengeTimer = document.getElementById('challenge-timer');
  const timedChallengeTimeRemaining = document.getElementById('challenge-time-remaining');
  const lessonFormula = document.getElementById('lesson-formula');
  const formulaNote = document.getElementById('formula-note');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const lessonDoneText = lessonDone.querySelector('span');
  const interactionText = document.getElementById('interaction-text');
  const mobileInteract = document.getElementById('mobile-interact');
  const nextPhaseButton = document.getElementById('next-phase-button');
  const principleDemo = document.getElementById('principle-demo');
  const distanceSlider = document.getElementById('distance-slider');
  const angleSlider = document.getElementById('angle-slider');
  const distanceValue = document.getElementById('distance-value');
  const angleValue = document.getElementById('angle-value');
  const heightValue = document.getElementById('height-value');
  const diagramBaseline = document.getElementById('diagram-baseline');
  const diagramEyeLevel = document.getElementById('diagram-eye-level');
  const diagramHeight = document.getElementById('diagram-height');
  const diagramSightline = document.getElementById('diagram-sightline');
  const diagramAngle = document.getElementById('diagram-angle');
  const diagramTheta = document.getElementById('diagram-theta');
  const diagramDistance = document.getElementById('diagram-distance');
  const diagramHeightLabel = document.getElementById('diagram-height-label');
  const diagramTrunk = document.getElementById('diagram-trunk');
  const diagramCanopy = document.getElementById('diagram-canopy');
  const diagramEye = document.getElementById('diagram-eye');
  const heightResult = document.querySelector('.height-result');
  const measurementForm = document.getElementById('measurement-form');
  const heightAnswer = document.getElementById('height-answer');
  const measurementHintButton = document.getElementById('measurement-hint-button');
  const measurementHint = document.getElementById('measurement-hint');
  const measurementFeedback = document.getElementById('measurement-feedback');
  const measurementSubmit = document.getElementById('measurement-submit');
  const measurementQuestionLabel = document.getElementById('measurement-question-label');

  const sceneWidth = 1000;
  const sceneHeight = 600;
  const instrumentX = 455;
  const smallTreeReadings = { distance: 6, angle: 22, eyeHeight: 1.6 };
  const challengeReadings = { distance: 8, angle: 28, eyeHeight: 1.5 };
  const streetlightReadings = { distance: 12, angle: 30, eyeHeight: 1.6 };
  const buildingReadings = { distance: 15, angle: 20, eyeHeight: 1.6 };
  const puzzleReadings = { distance: 18, angle: 24, eyeHeight: 1.5 };
  const tallTreeReadings = { distance: 26, angle: 32, eyeHeight: 1.7 };
  const towerReadings = { distance: 35, angle: 28, eyeHeight: 1.7 };
  const anglePuzzleScenarios = [
    { target: 'tall tree', readings: tallTreeReadings, height: 17.9, answer: '32°', choices: ['28°', '32°', '40°'] },
    { target: 'lookout tower', readings: towerReadings, height: 20.3, answer: '28°', choices: ['24°', '28°', '32°'] }
  ];
  const measurementMistakes = [
    {
      title: 'Fix the baseline distance',
      prompt: 'A teammate measured 35 m along the sloped trail to the tower. Which distance belongs in the height formula?',
      answer: 'Use the horizontal ground distance from the survey point to the tower base.',
      choices: [
        'Use the horizontal ground distance from the survey point to the tower base.',
        'Use the length of the sloped trail.',
        'Use the distance along the sightline to the tower top.'
      ],
      explanation: 'Correct. d is the horizontal ground distance to the tower base, not the sloped path or sightline.'
    },
    {
      title: 'Restore the eye height',
      prompt: 'A calculation gives a vertical rise of 18.6 m, but the report lists the tower height as 18.6 m. What was missed?',
      answer: 'Add the 1.7 m eye height to the rise, giving a total height of about 20.3 m.',
      choices: [
        'Subtract the 1.7 m eye height from the rise.',
        'Add the 1.7 m eye height to the rise, giving a total height of about 20.3 m.',
        'Ignore eye height because the angle already includes it.'
      ],
      explanation: 'Correct. The tangent gives rise above the observer, so add 1.7 m to get the tower’s full height.'
    },
    {
      title: 'Correct the angle reference',
      prompt: 'A teammate recorded 28° between the sightline and the vertical tower. How should the elevation angle be measured?',
      answer: 'Measure upward from the horizontal eye-level line to the sightline.',
      choices: [
        'Measure from the vertical tower to the sightline.',
        'Measure upward from the horizontal eye-level line to the sightline.',
        'Measure between the tower and the ground.'
      ],
      explanation: 'Correct. The angle of elevation starts at the horizontal eye-level line and rises to the sightline.'
    }
  ];
  const timedChallengeScenarios = [
    { target: 'ridge tree', readings: { distance: 22, angle: 24, eyeHeight: 1.6 } },
    { target: 'lookout tower', readings: { distance: 32, angle: 29, eyeHeight: 1.7 } },
    { target: 'summit pine', readings: { distance: 30, angle: 34, eyeHeight: 1.6 } }
  ];
  const multiObjectScenarios = [
    { target: 'tall tree', readings: tallTreeReadings },
    { target: 'lookout tower', readings: towerReadings },
    { target: 'summit pine', readings: { distance: 30, angle: 35, eyeHeight: 1.6 } }
  ];
  const advancedSurveyReadings = { distance: 42, angle: 38, eyeHeight: 1.6 };
  const advancedSurveyCheckReadings = { distance: 55, angle: 31, eyeHeight: 1.8 };
  const advancedSurveyHeight = advancedSurveyReadings.distance
    * Math.tan(advancedSurveyReadings.angle * Math.PI / 180)
    + advancedSurveyReadings.eyeHeight;
  const advancedSurveyRoundedHeight = Number(advancedSurveyHeight.toFixed(1));
  const advancedSurveyAngle = Math.atan(
    (advancedSurveyRoundedHeight - advancedSurveyCheckReadings.eyeHeight)
      / advancedSurveyCheckReadings.distance
  ) * 180 / Math.PI;
  const advancedSurveyAngleAnswer = `${Math.round(advancedSurveyAngle)}°`;
  const advancedSurveyAngleChoices = [
    `${Math.round(advancedSurveyAngle) - 2}°`,
    advancedSurveyAngleAnswer,
    `${Math.round(advancedSurveyAngle) + 2}°`
  ];
  const largeBuildingReadings = { distance: 48, angle: 42, eyeHeight: 1.7 };
  const monumentReadings = { distance: 58, angle: 38, eyeHeight: 1.7 };
  const difficultCalculationReadings = { distance: 57, angle: 37, eyeHeight: 1.7 };
  const hiddenMeasurementClues = [
    {
      key: 'distance',
      title: 'Find the hidden tape reading',
      prompt: 'The faded tape marker is two metres past the 40 m post. Which horizontal distance was recorded?',
      answer: '42 m',
      choices: ['39 m', '42 m', '45 m'],
      value: 42,
      explanation: 'The tape marker is 2 m beyond 40 m, so the horizontal distance is 42 m.'
    },
    {
      key: 'angle',
      title: 'Recover the sighting angle',
      prompt: 'The angle card says the elevation is 3° above 30°. Which angle did the filament record?',
      answer: '33°',
      choices: ['31°', '33°', '36°'],
      value: 33,
      explanation: '30° + 3° gives a 33° angle of elevation.'
    },
    {
      key: 'eyeHeight',
      title: 'Check the instrument height',
      prompt: 'The observer mark is 0.2 m below the 1.8 m line. What eye height should be added?',
      answer: '1.6 m',
      choices: ['1.4 m', '1.6 m', '1.8 m'],
      value: 1.6,
      explanation: '1.8 m − 0.2 m gives an eye height of 1.6 m.'
    }
  ];
  const hiddenChallengeReadings = { distance: 0, angle: 0, eyeHeight: 0 };
  const finalExamHeightReadings = { distance: 38, angle: 30, eyeHeight: 1.6 };
  const finalExamAngleReadings = { distance: 58, angle: 34, eyeHeight: 1.7 };
  const finalBossReadings = [
    { station: 'A', distance: 42, angle: 40, eyeHeight: 1.6 },
    { station: 'B', distance: 56, angle: 32, eyeHeight: 1.6 }
  ];
  const finalBossAgreementTolerance = .6;
  const finalBossVerificationChoices = [
    'Yes — both estimates agree within 0.6 m.',
    'No — the two stations cannot measure the same height.',
    'No — the farther station must always give a taller result.'
  ];
  const finalBossVerificationAnswer = finalBossVerificationChoices[0];
  const finalExamQuestions = [
    {
      type: 'choice',
      title: 'Question 1 · Select the height formula',
      prompt: 'Which equation calculates total height from horizontal distance, elevation angle, and eye height?',
      choices: [
        'H = d · tan(θ) + h_eye',
        'H = d ÷ tan(θ) + h_eye',
        'H = d · tan(θ) − h_eye'
      ],
      answer: 'H = d · tan(θ) + h_eye',
      explanation: 'Correct. Tangent gives the rise above eye level; add eye height for the total.'
    },
    {
      type: 'choice',
      title: 'Question 2 · Identify the elevation angle',
      prompt: 'From which reference line is the angle of elevation measured?',
      choices: [
        'From the horizontal eye-level line upward to the sightline',
        'From the vertical side of the object to the sightline',
        'Along the ground from the observer to the object'
      ],
      answer: 'From the horizontal eye-level line upward to the sightline',
      explanation: 'Correct. The elevation angle starts at the horizontal eye-level line and rises to the target.'
    },
    {
      type: 'height',
      title: 'Question 3 · Calculate a tower height',
      target: 'research tower',
      prompt: `The research tower is ${finalExamHeightReadings.distance}.0 m away. Its top is at ${finalExamHeightReadings.angle}°, and your eye height is ${finalExamHeightReadings.eyeHeight.toFixed(1)} m. Calculate the total height.`
    },
    {
      type: 'choice',
      title: 'Question 4 · Find the missing angle',
      prompt: 'A mast is 41.2 m tall. From 58.0 m away, with an eye height of 1.7 m, which whole-degree elevation angle is closest?',
      choices: ['33°', '34°', '36°'],
      answer: '34°',
      explanation: 'Correct. θ = tan⁻¹((41.2 − 1.7) ÷ 58) ≈ 34.2°, so 34° is closest.'
    }
  ];
  const timedChallengeDuration = 90;
  const tools = [
    {
      id: 'clinometer',
      x: 280,
      name: 'Clinometer',
      clue: 'I measure the angle of elevation from your eye to the top of an object. Which instrument am I?',
      choices: ['Measuring tape', 'Clinometer', 'Compass'],
      explanation: 'A clinometer measures angles of elevation or slope. The angle helps with a height calculation.'
    },
    {
      id: 'hypsometer',
      x: instrumentX,
      name: 'Filament hypsometer',
      clue: 'I help estimate a tall object’s height by sighting its top and using a measured distance. Which instrument am I?',
      choices: ['Filament hypsometer', 'Thermometer', 'Measuring tape'],
      explanation: 'A filament hypsometer uses a sighting line and a scale to help measure height from the ground.'
    },
    {
      id: 'tape',
      x: 650,
      name: 'Measuring tape',
      clue: 'I measure the horizontal distance from the observer to the tree. Which instrument am I?',
      choices: ['Clinometer', 'Compass', 'Measuring tape'],
      explanation: 'A measuring tape gives the horizontal baseline distance used with the sighting angle.'
    }
  ];
  const player = { x: 190, direction: 1, moving: false, walkTime: 0 };
  const keysDown = new Set();
  const identifiedTools = new Set();
  let started = false;
  let lessonSeen = false;
  let currentPhase = 1;
  let currentLevel = 1;
  let activeTool = null;
  let answerRevealed = false;
  let phaseTwoComplete = false;
  let phaseThreeComplete = false;
  let phaseFourComplete = false;
  let phaseFiveComplete = false;
  let phaseSixComplete = false;
  let phaseSevenComplete = false;
  let phaseEightComplete = false;
  let phaseNineComplete = false;
  let phaseTenComplete = false;
  let phaseElevenComplete = false;
  let phaseTwelveComplete = false;
  let phaseThirteenComplete = false;
  let phaseFourteenComplete = false;
  let phaseFifteenComplete = false;
  let phaseSixteenComplete = false;
  let phaseSeventeenComplete = false;
  let phaseEighteenComplete = false;
  let phaseNineteenComplete = false;
  let phaseTwentyComplete = false;
  let phaseTwentyOneComplete = false;
  let phaseTwentyTwoComplete = false;
  let phaseTwentyThreeComplete = false;
  let phaseTwentyFourComplete = false;
  let phaseTwentyFiveComplete = false;
  let measurementCorrect = false;
  let challengeCorrect = false;
  let streetlightCorrect = false;
  let buildingCorrect = false;
  let calculationCorrect = false;
  let puzzleFormulaChosen = false;
  let puzzleCalculationCorrect = false;
  let tallTreeCorrect = false;
  let towerCorrect = false;
  let anglePuzzleStep = 0;
  let anglePuzzleAnswered = false;
  let mistakePuzzleStep = 0;
  let mistakePuzzleAnswered = false;
  let timedChallengeStep = 0;
  let timedChallengeCorrect = false;
  let timedChallengeRemaining = timedChallengeDuration;
  let timedChallengeExpired = false;
  let timedChallengeTimerId = null;
  let multiObjectStep = 0;
  let multiObjectCorrect = false;
  let multiObjectComparisonCorrect = false;
  const multiObjectResults = [];
  let advancedChallengeStep = 0;
  let advancedHeightCorrect = false;
  let advancedAngleCorrect = false;
  let largeBuildingCorrect = false;
  let monumentCorrect = false;
  let difficultCalculationStep = 0;
  let difficultRiseCorrect = false;
  let difficultTotalCorrect = false;
  let difficultRiseEntered = 0;
  let hiddenChallengeStep = 0;
  let hiddenClueCorrect = false;
  let hiddenMeasurementCorrect = false;
  let finalExamStep = 0;
  let finalExamQuestionCorrect = false;
  let finalExamScore = 0;
  let finalBossStep = 0;
  let finalBossHeightCorrect = false;
  let finalBossVerificationCorrect = false;
  let finalBossScore = 0;
  const finalBossMeasurements = [0, 0];
  let activeMeasurement = smallTreeReadings;
  let frameTime = 0;
  let toastTimer;

  function resizeCanvas() {
    const bounds = stage.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(
      canvas.width / sceneWidth,
      0,
      0,
      canvas.height / sceneHeight,
      0,
      0
    );
  }

  function roundedRect(x, y, width, height, radius) {
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
  }

  function drawCloud(x, y, scale) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = 'rgba(238, 241, 216, .38)';
    context.beginPath();
    context.ellipse(0, 8, 41, 12, 0, 0, Math.PI * 2);
    context.ellipse(-18, 2, 20, 15, 0, 0, Math.PI * 2);
    context.ellipse(5, -4, 24, 21, 0, 0, Math.PI * 2);
    context.ellipse(28, 4, 19, 13, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawPine(x, ground, scale, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, ground - 190 * scale);
    context.lineTo(x - 53 * scale, ground - 85 * scale);
    context.lineTo(x - 25 * scale, ground - 85 * scale);
    context.lineTo(x - 68 * scale, ground - 18 * scale);
    context.lineTo(x + 68 * scale, ground - 18 * scale);
    context.lineTo(x + 25 * scale, ground - 85 * scale);
    context.lineTo(x + 53 * scale, ground - 85 * scale);
    context.closePath();
    context.fill();
    context.fillRect(x - 6 * scale, ground - 20 * scale, 12 * scale, 20 * scale);
  }

  function drawTree() {
    const ground = 470;
    context.save();
    if (currentPhase >= 4) {
      const tallTreeTarget = currentPhase === 13
        || (currentPhase === 15 && anglePuzzleStep === 0)
        || (currentPhase === 17 && timedChallengeStep !== 1)
        || (currentPhase === 18 && multiObjectStep !== 1);
      const treeScale = currentPhase === 25 ? .86 : currentPhase === 18 && multiObjectStep >= 2 ? .65 : tallTreeTarget ? .6 : currentPhase === 6 ? .62 : .5;
      context.translate(838, ground);
      context.scale(treeScale, treeScale);
      context.translate(-838, -ground);
    }
    context.fillStyle = '#73573c';
    context.beginPath();
    context.moveTo(795, ground);
    context.lineTo(817, 204);
    context.lineTo(850, 198);
    context.lineTo(873, ground);
    context.closePath();
    context.fill();
    context.fillStyle = 'rgba(39, 62, 42, .42)';
    context.beginPath();
    context.moveTo(827, 450);
    context.lineTo(837, 218);
    context.lineTo(850, 214);
    context.lineTo(855, 450);
    context.closePath();
    context.fill();

    const leaves = [
      [838, 159, 102, '#254b3b'],
      [777, 183, 70, '#315a42'],
      [890, 190, 75, '#345d43'],
      [812, 120, 71, '#416b49'],
      [868, 121, 76, '#3c6747'],
      [748, 228, 57, '#3e6648'],
      [911, 229, 61, '#2f573f'],
      [837, 76, 52, '#4b7550'],
      [786, 139, 49, '#527d53'],
      [900, 146, 54, '#4b754c']
    ];
    for (const [x, y, radius, color] of leaves) {
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }

    context.strokeStyle = '#73573c';
    context.lineWidth = 15;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(835, 275);
    context.quadraticCurveTo(775, 205, 755, 176);
    context.moveTo(847, 260);
    context.quadraticCurveTo(902, 205, 925, 183);
    context.stroke();
    context.restore();
  }

  function drawFinalBossTree() {
    const aura = context.createRadialGradient(838, 258, 22, 838, 258, 250);
    aura.addColorStop(0, 'rgba(237, 211, 132, .2)');
    aura.addColorStop(1, 'rgba(237, 211, 132, 0)');
    context.fillStyle = aura;
    context.beginPath();
    context.ellipse(838, 258, 250, 230, 0, 0, Math.PI * 2);
    context.fill();
    drawTree();

    context.save();
    context.fillStyle = 'rgba(15, 39, 39, .9)';
    roundedRect(775, 82, 126, 19, 3);
    context.fill();
    context.fillStyle = '#f0d99c';
    context.font = '8px monospace';
    context.textAlign = 'center';
    context.fillText('CANOPY GUARDIAN', 838, 95);
    context.restore();
  }

  function drawLookoutTower() {
    context.save();
    context.lineCap = 'round';
    context.strokeStyle = '#584633';
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(806, 470);
    context.lineTo(823, 270);
    context.moveTo(870, 470);
    context.lineTo(853, 270);
    context.moveTo(818, 470);
    context.lineTo(829, 270);
    context.moveTo(858, 470);
    context.lineTo(847, 270);
    context.stroke();

    context.strokeStyle = '#8b6a45';
    context.lineWidth = 4;
    for (const y of [310, 350, 390, 430]) {
      const progress = (470 - y) / 200;
      const left = 806 + 17 * progress;
      const right = 870 - 17 * progress;
      context.beginPath();
      context.moveTo(left, y);
      context.lineTo(right, y);
      context.moveTo(left, y + 40);
      context.lineTo(right, y);
      context.moveTo(right, y + 40);
      context.lineTo(left, y);
      context.stroke();
    }

    context.fillStyle = '#6e5236';
    context.fillRect(800, 267, 77, 9);
    context.fillStyle = '#b09263';
    context.fillRect(821, 246, 34, 21);
    context.fillStyle = '#443d31';
    context.fillRect(818, 241, 40, 6);
    context.fillStyle = 'rgba(227, 213, 164, .85)';
    context.fillRect(828, 251, 8, 8);
    context.fillRect(841, 251, 8, 8);
    context.fillStyle = '#60462f';
    context.fillRect(836, 254, 5, 13);
    context.restore();
  }

  function drawLargeBuilding() {
    context.save();
    context.fillStyle = '#36494b';
    context.beginPath();
    context.moveTo(764, 115);
    context.lineTo(886, 95);
    context.lineTo(913, 112);
    context.lineTo(913, 470);
    context.lineTo(764, 470);
    context.closePath();
    context.fill();

    context.fillStyle = '#b4aa91';
    context.beginPath();
    context.moveTo(764, 115);
    context.lineTo(886, 95);
    context.lineTo(886, 452);
    context.lineTo(764, 470);
    context.closePath();
    context.fill();

    context.fillStyle = '#7b8175';
    context.beginPath();
    context.moveTo(886, 95);
    context.lineTo(913, 112);
    context.lineTo(913, 470);
    context.lineTo(886, 452);
    context.closePath();
    context.fill();

    context.fillStyle = '#4d5c59';
    context.beginPath();
    context.moveTo(754, 114);
    context.lineTo(884, 90);
    context.lineTo(923, 108);
    context.lineTo(892, 122);
    context.lineTo(764, 135);
    context.closePath();
    context.fill();

    for (let row = 0; row < 5; row += 1) {
      for (let column = 0; column < 3; column += 1) {
        const x = 777 + column * 34;
        const y = 150 + row * 55 - column * 3;
        context.fillStyle = (row + column) % 3 === 0 ? '#f2d89a' : '#49636a';
        context.fillRect(x, y, 18, 24);
        context.strokeStyle = 'rgba(40, 56, 55, .55)';
        context.lineWidth = 2;
        context.strokeRect(x, y, 18, 24);
      }
    }

    context.fillStyle = '#46534d';
    context.fillRect(820, 420, 26, 50);
    context.fillStyle = '#d7c7a2';
    context.fillRect(816, 416, 34, 5);
    context.fillStyle = 'rgba(17, 39, 43, .9)';
    roundedRect(764, 61, 134, 20, 3);
    context.fill();
    context.fillStyle = '#edf2e8';
    context.font = '8px monospace';
    context.textAlign = 'center';
    context.fillText('RIDGE OBSERVATORY', 831, 74);
    context.restore();
  }

  function drawTallMonument() {
    context.save();
    context.fillStyle = 'rgba(27, 38, 31, .3)';
    context.beginPath();
    context.ellipse(838, 474, 87, 11, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = '#73644d';
    context.fillRect(776, 444, 124, 26);
    context.fillStyle = '#c9b58e';
    context.fillRect(785, 430, 106, 14);
    context.fillStyle = '#9b8867';
    context.fillRect(796, 416, 84, 14);

    context.fillStyle = '#c4ae83';
    context.beginPath();
    context.moveTo(837, 158);
    context.lineTo(852, 180);
    context.lineTo(866, 416);
    context.lineTo(810, 416);
    context.lineTo(824, 180);
    context.closePath();
    context.fill();

    context.fillStyle = '#e0c99a';
    context.beginPath();
    context.moveTo(837, 158);
    context.lineTo(824, 180);
    context.lineTo(810, 416);
    context.lineTo(837, 416);
    context.closePath();
    context.fill();

    context.fillStyle = '#988260';
    context.beginPath();
    context.moveTo(837, 158);
    context.lineTo(852, 180);
    context.lineTo(866, 416);
    context.lineTo(837, 416);
    context.closePath();
    context.fill();

    context.fillStyle = '#6f6049';
    context.fillRect(816, 184, 43, 7);
    context.fillStyle = 'rgba(45, 54, 43, .76)';
    roundedRect(822, 245, 31, 82, 4);
    context.fill();
    context.strokeStyle = '#d7c292';
    context.lineWidth = 2;
    context.strokeRect(822, 245, 31, 82);
    context.fillStyle = '#ead6a9';
    context.font = '12px serif';
    context.textAlign = 'center';
    context.fillText('M', 837, 278);
    context.fillRect(831, 292, 12, 2);
    context.fillRect(826, 298, 22, 2);

    context.fillStyle = 'rgba(17, 39, 43, .9)';
    roundedRect(782, 124, 112, 19, 3);
    context.fill();
    context.fillStyle = '#edf2e8';
    context.font = '8px monospace';
    context.fillText('MEMORIAL MONUMENT', 838, 137);
    context.restore();
  }

  function drawHiddenChallengeMonument() {
    context.save();
    context.translate(0, 470);
    context.scale(1, .84);
    context.translate(0, -470);
    drawTallMonument();
    context.restore();
  }

  function getMeasurementTargetX() {
    return currentLevel === 2 && currentPhase >= 8 ? 750 : 838;
  }

  function getMeasurementEyeY() {
    if (currentLevel === 1) return 397;
    const sceneDistance = (getMeasurementTargetX() - instrumentX) / activeMeasurement.distance;
    return 470 - sceneDistance * activeMeasurement.eyeHeight;
  }

  function drawInstrument() {
    const baseY = 462;
    const targetX = currentPhase >= 4 ? getMeasurementTargetX() : instrumentX + 52;
    const eyeY = currentLevel >= 2 ? getMeasurementEyeY() : 397;
    const targetY = currentPhase >= 4
      ? eyeY - (targetX - instrumentX) * Math.tan(activeMeasurement.angle * Math.PI / 180)
      : 293;
    context.save();
    if (currentLevel >= 2) {
      const verticalScale = (470 - eyeY) / (470 - 397);
      context.translate(0, 470);
      context.scale(1, verticalScale);
      context.translate(0, -470);
    }
    context.strokeStyle = '#d1c8a9';
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX - 25, baseY);
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX + 25, baseY);
    context.moveTo(instrumentX, 408);
    context.lineTo(instrumentX, baseY);
    context.stroke();

    context.fillStyle = '#d8d1b5';
    roundedRect(instrumentX - 22, 385, 44, 27, 4);
    context.fill();
    context.fillStyle = '#375646';
    roundedRect(instrumentX - 12, 391, 24, 13, 2);
    context.fill();
    context.fillStyle = 'rgba(15, 39, 39, .78)';
    roundedRect(instrumentX - 45, 468, 90, 21, 3);
    context.fill();
    context.fillStyle = '#d6e5cf';
    context.font = '9px monospace';
    context.textAlign = 'center';
    context.fillText('SIGHTING SCOPE', instrumentX, 482);
    context.restore();

    context.save();
    context.strokeStyle = '#c8ecac';
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(instrumentX + 1, eyeY);
    context.lineTo(targetX, targetY);
    context.stroke();
    context.fillStyle = '#e8d59b';
    context.beginPath();
    context.arc(targetX, targetY, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawClinometer() {
    const x = 280;
    context.save();
    context.strokeStyle = '#d1c8a9';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(x, 431);
    context.lineTo(x - 15, 461);
    context.moveTo(x, 431);
    context.lineTo(x + 15, 461);
    context.stroke();
    context.fillStyle = '#d7cba8';
    context.beginPath();
    context.arc(x, 420, 17, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#375646';
    context.beginPath();
    context.arc(x, 420, 12, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#e6d9ac';
    context.lineWidth = 1;
    context.beginPath();
    context.arc(x, 420, 8, Math.PI, Math.PI * 2);
    context.moveTo(x, 420);
    context.lineTo(x + 6, 415);
    context.stroke();
    context.fillStyle = '#e6d9ac';
    context.beginPath();
    context.arc(x, 420, 2, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawTapeMeasure() {
    const x = 650;
    context.save();
    context.strokeStyle = '#e3b553';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(x - 40, 448);
    context.lineTo(x + 43, 448);
    context.stroke();
    context.strokeStyle = 'rgba(248, 227, 159, .9)';
    context.lineWidth = 1;
    for (let tick = 0; tick < 7; tick += 1) {
      const tickX = x - 30 + tick * 12;
      context.beginPath();
      context.moveTo(tickX, 445);
      context.lineTo(tickX, tick % 2 === 0 ? 438 : 441);
      context.stroke();
    }
    context.fillStyle = '#d4a84e';
    roundedRect(x - 14, 428, 28, 29, 5);
    context.fill();
    context.fillStyle = '#f1daa2';
    context.beginPath();
    context.arc(x, 442, 7, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#b98b3e';
    context.beginPath();
    context.arc(x, 442, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawSurveyBaseline() {
    if (currentPhase < 4) return;
    const targetX = getMeasurementTargetX();
    const labelX = (instrumentX + targetX) / 2;
    context.save();
    context.strokeStyle = '#e8d59b';
    context.lineWidth = 1.5;
    context.setLineDash([6, 5]);
    context.beginPath();
    context.moveTo(instrumentX, 512);
    context.lineTo(targetX, 512);
    context.stroke();
    context.setLineDash([]);
    context.beginPath();
    context.moveTo(instrumentX, 504);
    context.lineTo(instrumentX, 520);
    context.moveTo(targetX, 504);
    context.lineTo(targetX, 520);
    context.stroke();
    context.fillStyle = 'rgba(15, 39, 39, .86)';
    roundedRect(labelX - 32.5, 519, 65, 20, 3);
    context.fill();
    context.fillStyle = '#edf2e8';
    context.font = '9px monospace';
    context.textAlign = 'center';
    const distanceLabel = currentPhase >= 10
      ? `d = ${activeMeasurement.distance.toFixed(1)} m`
      : `${activeMeasurement.distance.toFixed(1)} m`;
    context.fillText(distanceLabel, labelX, 533);
    context.restore();
  }

  function updatePrincipleDemo() {
    const distance = Number(distanceSlider.value);
    const angle = Number(angleSlider.value);
    const radians = angle * Math.PI / 180;
    const observerX = 122;
    const eyeY = 157;
    const groundY = 165;
    const scale = 5;
    const treeX = observerX + distance * scale;
    const topY = eyeY - distance * scale * Math.tan(radians);
    const height = distance * Math.tan(radians) + activeMeasurement.eyeHeight;
    const arcX = observerX + 20 * Math.cos(radians);
    const arcY = eyeY - 20 * Math.sin(radians);
    const angleLabelX = observerX + 28 * Math.cos(radians / 2);
    const angleLabelY = eyeY - 28 * Math.sin(radians / 2) + 3;

    distanceValue.textContent = `${distance} m`;
    angleValue.textContent = `${angle}°`;
    heightValue.textContent = `${height.toFixed(1)} m`;

    diagramBaseline.setAttribute('x1', String(observerX));
    diagramBaseline.setAttribute('x2', String(treeX));
    diagramBaseline.setAttribute('y1', String(groundY));
    diagramBaseline.setAttribute('y2', String(groundY));
    diagramEyeLevel.setAttribute('x1', String(observerX));
    diagramEyeLevel.setAttribute('x2', String(treeX));
    diagramEyeLevel.setAttribute('y1', String(eyeY));
    diagramEyeLevel.setAttribute('y2', String(eyeY));
    diagramHeight.setAttribute('x1', String(treeX));
    diagramHeight.setAttribute('x2', String(treeX));
    diagramHeight.setAttribute('y1', String(topY));
    diagramHeight.setAttribute('y2', String(groundY));
    diagramSightline.setAttribute('x1', String(observerX));
    diagramSightline.setAttribute('x2', String(treeX));
    diagramSightline.setAttribute('y1', String(eyeY));
    diagramSightline.setAttribute('y2', String(topY));
    diagramAngle.setAttribute('d', `M ${observerX + 20} ${eyeY} A 20 20 0 0 0 ${arcX.toFixed(2)} ${arcY.toFixed(2)}`);
    diagramTheta.setAttribute('x', String(angleLabelX));
    diagramTheta.setAttribute('y', String(angleLabelY));
    diagramDistance.setAttribute('x', String((observerX + treeX) / 2));
    diagramDistance.textContent = `d = ${distance} m`;
    diagramHeightLabel.setAttribute('x', String(treeX + 10));
    diagramHeightLabel.setAttribute('y', String((topY + groundY) / 2));
    diagramTrunk.setAttribute('x', String(treeX - 5));
    diagramTrunk.setAttribute('y', String(topY + 10));
    diagramTrunk.setAttribute('height', String(Math.max(0, groundY - topY - 10)));
    diagramCanopy.setAttribute('cx', String(treeX));
    diagramCanopy.setAttribute('cy', String(topY + 5));
    diagramEye.setAttribute('cx', String(observerX));
    diagramEye.setAttribute('cy', String(eyeY));
  }

  function drawPlayer(time) {
    const ground = 462;
    const stride = player.moving ? Math.sin(time * 12) * 4 : 0;
    const bob = player.moving ? Math.abs(Math.sin(time * 12)) * 2 : 0;

    context.save();
    context.translate(player.x, ground - bob);
    context.scale(player.direction, 1);
    context.fillStyle = 'rgba(18, 39, 31, .25)';
    context.beginPath();
    context.ellipse(0, 4, 19, 5, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#433c32';
    context.lineWidth = 6;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(-5, -29);
    context.lineTo(-7 + stride, -7);
    context.moveTo(5, -29);
    context.lineTo(7 - stride, -7);
    context.stroke();

    context.fillStyle = '#d69d70';
    context.fillRect(-6, -52, 12, 8);
    context.fillStyle = '#d6c6a0';
    context.beginPath();
    context.moveTo(-12, -51);
    context.lineTo(12, -51);
    context.lineTo(9, -27);
    context.lineTo(-9, -27);
    context.closePath();
    context.fill();
    context.strokeStyle = '#d6c6a0';
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-10, -48);
    context.lineTo(-16, -33);
    context.moveTo(10, -48);
    context.lineTo(15, -36);
    context.stroke();
    context.fillStyle = '#d69d70';
    context.beginPath();
    context.arc(0, -61, 8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#425446';
    context.beginPath();
    context.arc(0, -64, 10, Math.PI, Math.PI * 2);
    context.lineTo(9, -60);
    context.lineTo(-9, -60);
    context.fill();
    context.restore();
  }

  function drawStreetlightScene() {
    const sky = context.createLinearGradient(0, 0, 0, sceneHeight);
    sky.addColorStop(0, '#657d88');
    sky.addColorStop(.58, '#b7aa91');
    sky.addColorStop(1, '#d7bd8e');
    context.fillStyle = sky;
    context.fillRect(0, 0, sceneWidth, sceneHeight);

    const sunGlow = context.createRadialGradient(660, 170, 8, 660, 170, 180);
    sunGlow.addColorStop(0, 'rgba(248, 208, 139, .62)');
    sunGlow.addColorStop(1, 'rgba(248, 208, 139, 0)');
    context.fillStyle = sunGlow;
    context.fillRect(450, 0, 430, 390);

    const buildings = [
      [-35, 177, 175, 253, '#43565d'],
      [125, 108, 166, 322, '#52666b'],
      [281, 155, 176, 275, '#394e55'],
      [446, 90, 188, 336, '#4b5e63'],
      [621, 142, 167, 283, '#3e5359'],
      [779, 106, 170, 318, '#53656a'],
      [930, 184, 110, 240, '#40545b']
    ];
    for (const [x, y, width, height, color] of buildings) {
      context.fillStyle = color;
      context.fillRect(x, y, width, height);
      context.fillStyle = 'rgba(225, 203, 151, .46)';
      for (let windowY = y + 22; windowY < y + height - 14; windowY += 34) {
        for (let windowX = x + 17; windowX < x + width - 10; windowX += 31) {
          context.fillRect(windowX, windowY, 11, 17);
        }
      }
      context.fillStyle = 'rgba(26, 45, 50, .22)';
      context.fillRect(x, y, width, 7);
    }

    context.fillStyle = '#303d40';
    context.fillRect(0, 408, sceneWidth, 192);
    context.fillStyle = '#8d8a78';
    context.fillRect(0, 408, sceneWidth, 27);
    context.fillStyle = '#c1ae88';
    context.fillRect(0, 435, sceneWidth, 28);
    context.strokeStyle = 'rgba(238, 219, 171, .55)';
    context.lineWidth = 2;
    context.setLineDash([26, 23]);
    context.beginPath();
    context.moveTo(0, 548);
    context.lineTo(sceneWidth, 548);
    context.stroke();
    context.setLineDash([]);

    const lampGlow = context.createRadialGradient(838, 198, 4, 838, 198, 110);
    lampGlow.addColorStop(0, 'rgba(255, 224, 158, .58)');
    lampGlow.addColorStop(1, 'rgba(255, 224, 158, 0)');
    context.fillStyle = lampGlow;
    context.fillRect(720, 76, 240, 250);

    context.fillStyle = '#28363a';
    roundedRect(832, 198, 12, 272, 5);
    context.fill();
    context.strokeStyle = '#28363a';
    context.lineWidth = 9;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(838, 203);
    context.quadraticCurveTo(838, 182, 838, 182);
    context.stroke();
    context.fillStyle = '#28363a';
    roundedRect(816, 181, 44, 13, 5);
    context.fill();
    context.fillStyle = '#ffe4a8';
    context.beginPath();
    context.ellipse(838, 198, 13, 5, 0, 0, Math.PI * 2);
    context.fill();
    if (currentPhase >= 8) {
      drawSmallBuilding();
      if (currentPhase >= 9) drawObservationMarkers();
      if (currentPhase >= 10) drawDistanceLessonAnnotations();
    } else {
      context.fillStyle = 'rgba(17, 39, 43, .82)';
      roundedRect(746, 221, 130, 23, 3);
      context.fill();
      context.fillStyle = '#e8ead7';
      context.font = '9px monospace';
      context.textAlign = 'center';
      context.fillText('STREETLIGHT · TARGET', 811, 236);
    }

    context.fillStyle = 'rgba(231, 220, 181, .62)';
    for (let i = 0; i < 22; i += 1) {
      const x = (i * 173 + 45) % sceneWidth;
      const y = 445 + ((i * 41) % 145);
      context.beginPath();
      context.arc(x, y, 1 + (i % 2), 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawSmallBuilding() {
    const roofY = currentPhase >= 12 ? 314 : 325;
    context.save();
    context.fillStyle = '#38494d';
    context.fillRect(689, roofY, 122, 10);
    context.fillStyle = '#a59b83';
    context.fillRect(696, roofY + 10, 108, 470 - (roofY + 10));
    context.fillStyle = '#827e70';
    context.fillRect(785, roofY + 10, 19, 470 - (roofY + 10));
    context.fillStyle = 'rgba(244, 215, 150, .82)';
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 2; column += 1) {
        context.fillRect(711 + column * 43, roofY + 24 + row * 28, 17, 15);
      }
    }
    context.fillStyle = '#3a4b4d';
    context.fillRect(741, 426, 20, 44);
    context.fillStyle = '#c9bd9a';
    context.fillRect(741, 424, 20, 3);
    context.fillStyle = 'rgba(17, 39, 43, .82)';
    roundedRect(704, roofY - 17, 92, 18, 3);
    context.fill();
    context.fillStyle = '#e8ead7';
    context.font = '8px monospace';
    context.textAlign = 'center';
    context.fillText('SMALL BUILDING', 750, roofY - 5);
    context.restore();
  }

  function drawObservationMarkers() {
    context.save();
    context.fillStyle = 'rgba(126, 112, 82, .72)';
    context.beginPath();
    context.moveTo(255, 438);
    context.lineTo(351, 455);
    context.lineTo(351, 468);
    context.lineTo(255, 468);
    context.closePath();
    context.fill();

    context.fillStyle = '#6f775d';
    roundedRect(650, 435, 43, 28, 4);
    context.fill();
    context.fillStyle = '#71845b';
    for (const [x, y, radius] of [[661, 433, 11], [676, 430, 12], [687, 435, 9]]) {
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }

    const markers = [
      { label: 'A', x: 305, y: 458, correct: false },
      { label: 'B', x: 455, y: 462, labelX: 500, labelY: 428, correct: true },
      { label: 'C', x: 620, y: 462, correct: false }
    ];
    for (const marker of markers) {
      const selected = phaseNineComplete && marker.correct;
      const color = selected ? '#c8ecac' : '#f0d48d';
      const labelX = marker.labelX || marker.x;
      const labelY = marker.labelY || marker.y - 34;
      context.strokeStyle = color;
      context.fillStyle = 'rgba(17, 39, 43, .9)';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(marker.x, marker.y - 7);
      context.lineTo(marker.x, marker.y - 24);
      if (labelX !== marker.x || labelY !== marker.y - 34) {
        context.moveTo(marker.x, marker.y - 24);
        context.lineTo(labelX, labelY + 11);
      }
      context.stroke();
      context.beginPath();
      context.arc(labelX, labelY, 11, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.fillStyle = color;
      context.font = '10px monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(marker.label, labelX, labelY);
    }
    context.restore();
  }

  function drawDistanceLessonAnnotations() {
    if (currentPhase < 10) return;
    const targetX = getMeasurementTargetX();
    const roofY = currentPhase >= 12 ? 314 : 335;
    context.save();
    context.strokeStyle = '#e8d59b';
    context.lineWidth = 1.5;
    context.setLineDash([4, 4]);
    context.beginPath();
    context.moveTo(targetX, roofY);
    context.lineTo(targetX, 470);
    context.stroke();
    context.setLineDash([]);
    context.beginPath();
    context.moveTo(targetX - 6, roofY);
    context.lineTo(targetX + 6, roofY);
    context.moveTo(targetX - 6, 470);
    context.lineTo(targetX + 6, 470);
    context.stroke();
    context.fillStyle = '#edf2e8';
    context.font = '10px monospace';
    context.textAlign = 'left';
    context.fillText('H', targetX + 9, 405);
    context.restore();
  }

  function drawScene(time) {
    if (currentLevel === 2) {
      drawStreetlightScene();
      drawInstrument();
      drawSurveyBaseline();
      drawPlayer(time);
      context.fillStyle = 'rgba(19, 34, 41, .1)';
      context.fillRect(0, 0, sceneWidth, sceneHeight);
      return;
    }

    const sky = context.createLinearGradient(0, 0, 0, sceneHeight);
    sky.addColorStop(0, '#9bb69b');
    sky.addColorStop(.55, '#b8c5a0');
    sky.addColorStop(1, '#d4c99d');
    context.fillStyle = sky;
    context.fillRect(0, 0, sceneWidth, sceneHeight);

    context.fillStyle = 'rgba(249, 226, 161, .7)';
    context.beginPath();
    context.arc(685, 108, 40, 0, Math.PI * 2);
    context.fill();
    drawCloud(170, 104, .9);
    drawCloud(518, 148, .63);

    context.fillStyle = '#82977b';
    context.beginPath();
    context.moveTo(0, 340);
    context.quadraticCurveTo(180, 236, 360, 321);
    context.quadraticCurveTo(530, 236, 710, 307);
    context.quadraticCurveTo(850, 240, 1000, 306);
    context.lineTo(1000, 480);
    context.lineTo(0, 480);
    context.fill();

    drawPine(90, 402, .85, '#4d7054');
    drawPine(230, 393, .72, '#5c7956');
    drawPine(651, 396, .81, '#557653');
    drawPine(959, 402, .9, '#4b6a4e');

    const ground = context.createLinearGradient(0, 398, 0, 600);
    ground.addColorStop(0, '#687e53');
    ground.addColorStop(1, '#344f3c');
    context.fillStyle = ground;
    context.fillRect(0, 398, sceneWidth, 202);

    context.fillStyle = '#9b906c';
    context.beginPath();
    context.moveTo(263, 600);
    context.quadraticCurveTo(325, 510, 443, 477);
    context.quadraticCurveTo(554, 440, 604, 420);
    context.lineTo(710, 420);
    context.quadraticCurveTo(613, 499, 547, 600);
    context.fill();
    context.fillStyle = 'rgba(226, 205, 154, .46)';
    context.beginPath();
    context.moveTo(286, 600);
    context.quadraticCurveTo(369, 510, 485, 470);
    context.strokeStyle = 'rgba(222, 207, 165, .5)';
    context.lineWidth = 2;
    context.stroke();

    for (let i = 0; i < 38; i += 1) {
      const x = (i * 137 + 41) % sceneWidth;
      const y = 425 + ((i * 59) % 158);
      context.fillStyle = i % 3 === 0 ? 'rgba(206, 214, 143, .75)' : 'rgba(35, 75, 48, .55)';
      context.beginPath();
      context.ellipse(x, y, 2 + (i % 3), 1.5, 0, 0, Math.PI * 2);
      context.fill();
    }

    if (currentPhase === 24 && finalExamStep !== 2) {
      context.save();
      context.globalAlpha = .32;
      if (finalExamStep === 3) {
        drawLookoutTower();
      } else {
        drawHiddenChallengeMonument();
      }
      context.restore();
      drawPlayer(time);
      context.fillStyle = 'rgba(19, 46, 34, .18)';
      context.fillRect(0, 0, sceneWidth, sceneHeight);
      return;
    }

    if (currentPhase === 23 && hiddenChallengeStep < hiddenMeasurementClues.length) {
      context.save();
      context.globalAlpha = .28;
      drawHiddenChallengeMonument();
      context.restore();
      drawPlayer(time);
      context.fillStyle = 'rgba(19, 46, 34, .18)';
      context.fillRect(0, 0, sceneWidth, sceneHeight);
      return;
    }

    if (currentPhase === 20) {
      drawLargeBuilding();
    } else if (currentPhase === 21 || currentPhase === 22) {
      drawTallMonument();
    } else if (currentPhase === 23) {
      drawHiddenChallengeMonument();
    } else if (currentPhase === 24 && finalExamStep === 2) {
      drawLookoutTower();
    } else if (currentPhase === 25) {
      drawFinalBossTree();
    } else if (currentLevel >= 3 && (
      currentPhase === 14
      || currentPhase === 16
      || (currentPhase === 15 && anglePuzzleStep === 1)
      || (currentPhase === 17 && timedChallengeStep === 1)
      || (currentPhase === 18 && multiObjectStep === 1)
      || currentPhase === 19
    )) {
      drawLookoutTower();
    } else {
      drawTree();
    }
    drawClinometer();
    drawInstrument();
    drawTapeMeasure();
    drawSurveyBaseline();

    const nearbyTool = getNearbyTool();
    if (started && nearbyTool) {
      const pulse = 1 + Math.sin(time * 3) * .1;
      context.strokeStyle = 'rgba(200, 236, 172, .65)';
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(nearbyTool.x, 431, 29 * pulse, 0, Math.PI * 2);
      context.stroke();
    }

    drawPlayer(time);
    context.fillStyle = 'rgba(19, 46, 34, .12)';
    context.fillRect(0, 0, sceneWidth, sceneHeight);
  }

  function getNearbyTool() {
    if (!started || phaseTwoComplete) return null;
    const availableTools = currentPhase === 1
      ? tools.filter((tool) => tool.id === 'hypsometer')
      : tools.filter((tool) => !identifiedTools.has(tool.id));
    return availableTools.reduce((nearest, tool) => {
      const distance = Math.abs(player.x - tool.x);
      if (distance > 82 || (nearest && distance >= nearest.distance)) return nearest;
      return { ...tool, distance };
    }, null);
  }

  function updateToolObjective() {
    const count = identifiedTools.size;
    objectiveText.textContent = `Identify the field tools (${count}/3)`;
    progressText.textContent = `TOOLS IDENTIFIED ${count}/3`;
  }

  function beginPrincipleLesson() {
    if (!phaseTwoComplete || phaseThreeComplete) return;
    currentPhase = 3;
    phaseLabel.textContent = 'PHASE 03 / 25';
    objectiveText.textContent = 'Learn how the filament reveals height';
    progressText.textContent = 'EXPLORE THE FILAMENT PRINCIPLE';
    lessonEyebrow.textContent = 'LEVEL 01 · PHASE 03';
    lessonTitle.textContent = 'Follow the filament';
    lessonDescription.textContent = 'Aim the sighting filament at the top of the tree. The sightline, horizontal distance, and vertical height form a right triangle.';
    lessonSubhead.textContent = 'THE FILAMENT PRINCIPLE';
    lessonDetail.textContent = 'tan(θ) = vertical rise ÷ horizontal distance. Add the instrument’s eye height to the rise to find the total height.';
    formulaNote.textContent = 'H = d · tan(θ) + h_eye  ·  example eye height: 1.6 m';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    heightResult.hidden = false;
    distanceSlider.max = '20';
    distanceSlider.disabled = false;
    angleSlider.disabled = false;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = false;
    lessonDoneText.textContent = 'I understand the principle';
    answerRevealed = false;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
    updatePrincipleDemo();
  }

  function beginTreeMeasurement() {
    if (!phaseThreeComplete || phaseFourComplete) return;
    if (currentPhase !== 4) heightAnswer.value = '';
    currentPhase = 4;
    activeMeasurement = smallTreeReadings;
    phaseLabel.textContent = 'PHASE 04 / 25';
    objectiveText.textContent = 'Measure the small tree';
    progressText.textContent = 'SMALL TREE SURVEY';
    lessonEyebrow.textContent = 'LEVEL 01 · PHASE 04';
    lessonTitle.textContent = 'Measure a small tree';
    lessonDescription.textContent = 'At the marked survey point, the tree is 6.0 m away. Sight its top at an angle of 22°. Your eye is 1.6 m above the ground.';
    lessonSubhead.textContent = 'YOUR FIELD READINGS';
    lessonDetail.textContent = 'Use the measured distance, sighting angle, and eye height to calculate the tree’s total height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the tree’s total height ';
    formulaNote.textContent = 'Calculate H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    distanceSlider.value = '6';
    angleSlider.value = '22';
    distanceSlider.disabled = true;
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !measurementCorrect;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = measurementCorrect;
    lessonDone.hidden = !measurementCorrect;
    lessonDoneText.textContent = 'Finish measurement';
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginBasicMeasurementChallenge() {
    if (!phaseFiveComplete || phaseSixComplete) return;
    if (currentPhase !== 6) heightAnswer.value = '';
    currentPhase = 6;
    activeMeasurement = challengeReadings;
    phaseLabel.textContent = 'PHASE 06 / 25';
    objectiveText.textContent = 'Complete the basic measurement challenge';
    progressText.textContent = 'BASIC MEASUREMENT CHALLENGE';
    lessonEyebrow.textContent = 'LEVEL 01 · PHASE 06';
    lessonTitle.textContent = 'Measure the next tree';
    lessonDescription.textContent = 'A second tree stands 8.0 m from the survey point. The filament sights its top at 28°. Your eye is 1.5 m above the ground.';
    lessonSubhead.textContent = 'PUT IT ALL TOGETHER';
    lessonDetail.textContent = 'Use the measured horizontal distance, angle of elevation, and eye height to calculate the total tree height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the tree’s total height ';
    formulaNote.textContent = 'Calculate H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = challengeCorrect;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !challengeCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !challengeCorrect;
    lessonDoneText.textContent = 'Complete the challenge';
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginStreetlightChallenge() {
    if (!phaseSixComplete || phaseSevenComplete) return;
    if (currentPhase !== 7) heightAnswer.value = '';
    currentPhase = 7;
    currentLevel = 2;
    activeMeasurement = streetlightReadings;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 07 / 25';
    canvas.setAttribute('aria-label', 'City street scene with a streetlight and measuring instrument');
    siteLabel.textContent = 'FIELD SITE 02';
    sceneLocation.textContent = 'NORTH CAMPUS AVENUE';
    objectiveText.textContent = 'Measure the streetlight';
    progressText.textContent = 'STREETLIGHT SURVEY';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 07';
    lessonTitle.textContent = 'Measure the streetlight';
    lessonDescription.textContent = 'At the marked survey point, the streetlight is 12.0 m away. The filament sights its lamp at an angle of 30°. Your eye is 1.6 m above the ground.';
    lessonSubhead.textContent = 'FIELD READINGS';
    lessonDetail.textContent = 'Use the measured horizontal distance, angle of elevation, and eye height to calculate the streetlight’s total height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the streetlight’s total height ';
    formulaNote.textContent = 'Calculate H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = streetlightCorrect;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !streetlightCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !streetlightCorrect;
    lessonDoneText.textContent = 'Finish streetlight measurement';
    nextPhaseButton.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function beginBuildingChallenge() {
    if (!phaseSevenComplete || phaseEightComplete) return;
    if (currentPhase !== 8) heightAnswer.value = '';
    currentPhase = 8;
    currentLevel = 2;
    activeMeasurement = buildingReadings;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 08 / 25';
    siteLabel.textContent = 'FIELD SITE 03';
    sceneLocation.textContent = 'NORTH CAMPUS COURT';
    canvas.setAttribute('aria-label', 'Campus street scene with a small building and measuring instrument');
    objectiveText.textContent = 'Measure the small building';
    progressText.textContent = 'SMALL BUILDING SURVEY';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 08';
    lessonTitle.textContent = 'Measure a small building';
    lessonDescription.textContent = 'The small building is 15.0 m from the survey point. Sight its roof at an angle of 20°. Your eye is 1.6 m above the ground.';
    lessonSubhead.textContent = 'FIELD READINGS';
    lessonDetail.textContent = 'Use the measured horizontal distance, angle of elevation, and eye height to calculate the building’s total height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the building’s total height ';
    formulaNote.textContent = 'Calculate H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = buildingCorrect;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !buildingCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !buildingCorrect;
    lessonDoneText.textContent = 'Finish building measurement';
    nextPhaseButton.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function beginHeightCalculation() {
    if (!phaseTenComplete || phaseElevenComplete) return;
    if (currentPhase !== 11) heightAnswer.value = '';
    currentPhase = 11;
    currentLevel = 2;
    activeMeasurement = buildingReadings;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 11 / 25';
    siteLabel.textContent = 'FIELD SITE 03';
    sceneLocation.textContent = 'NORTH CAMPUS COURT';
    canvas.setAttribute('aria-label', 'Campus scene showing the sightline, baseline distance, and building height');
    objectiveText.textContent = 'Calculate the building height';
    progressText.textContent = 'CALCULATE HEIGHT H';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 11';
    lessonTitle.textContent = 'Calculate the height';
    lessonDescription.textContent = 'Use the given readings for the small building: horizontal distance 15.0 m, angle of elevation 20°, and eye height 1.6 m.';
    lessonSubhead.textContent = 'FIND THE TOTAL HEIGHT';
    lessonDetail.textContent = 'Calculate the vertical rise above your eye, then add the eye height to get the building’s total height.';
    formulaNote.textContent = 'Substitute the readings into H = d · tan(θ) + h_eye.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the building’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = calculationCorrect;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !calculationCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !calculationCorrect;
    lessonDoneText.textContent = 'Finish height calculation';
    nextPhaseButton.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function showPuzzleCalculation() {
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = `Now substitute d = ${activeMeasurement.distance}.0 m, θ = ${activeMeasurement.angle}°, and h_eye = ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    measurementForm.hidden = false;
    measurementSubmit.hidden = puzzleCalculationCorrect;
    quizOptions.hidden = true;
    quizFeedback.textContent = 'Correct. The formula combines the vertical rise with the height of the observation point.';
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDetail.textContent = 'The tangent gives the vertical rise above your eye. Add your eye height to find the building’s total height.';
  }

  function beginMeasurementPuzzle() {
    if (!phaseElevenComplete || phaseTwelveComplete) return;
    const resumingPuzzle = currentPhase === 12;
    if (!resumingPuzzle) {
      puzzleFormulaChosen = false;
      puzzleCalculationCorrect = false;
      heightAnswer.value = '';
    }

    currentPhase = 12;
    currentLevel = 2;
    activeMeasurement = puzzleReadings;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 12 / 25';
    siteLabel.textContent = 'FIELD SITE 03';
    sceneLocation.textContent = 'NORTH CAMPUS COURT';
    canvas.setAttribute('aria-label', 'Campus scene showing a building and the survey baseline, sightline, and height');
    objectiveText.textContent = 'Complete the measurement puzzle';
    progressText.textContent = 'SOLVE THE HEIGHT PUZZLE';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 12';
    lessonTitle.textContent = 'Complete the measurement puzzle';
    lessonDescription.textContent = 'A final building survey is waiting. Use the clear observation point, the horizontal baseline, the elevation angle, and eye height to solve it.';
    lessonSubhead.textContent = 'ASSEMBLE THE HEIGHT FORMULA';
    lessonDetail.textContent = 'Choose the equation that turns the measured distance and angle into the rise above your eye, then includes the instrument height.';
    measurementQuestionLabel.firstChild.textContent = 'Enter the building’s total height ';
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    heightResult.hidden = !puzzleCalculationCorrect;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    quizFeedback.classList.remove('is-correct');
    lessonDoneText.textContent = 'Finish measurement puzzle';
    lessonDone.hidden = !puzzleCalculationCorrect;
    nextPhaseButton.hidden = true;
    player.x = 455;

    if (puzzleFormulaChosen) {
      showPuzzleCalculation();
    } else {
      quizOptions.replaceChildren();
      quizOptions.setAttribute('aria-label', 'Choose the correct height formula');
      const formulas = [
        'H = d · tan(θ) + h_eye',
        'H = d ÷ tan(θ) + h_eye',
        'H = d · tan(θ) − h_eye'
      ];
      for (const formula of formulas) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = formula;
        button.addEventListener('click', () => answerPuzzleFormula(button, formula));
        quizOptions.appendChild(button);
      }
      quizOptions.hidden = false;
      quizFeedback.hidden = true;
    }
    lessonCard.hidden = false;
  }

  function answerPuzzleFormula(selectedButton, formula) {
    if (puzzleFormulaChosen) return;
    if (formula !== 'H = d · tan(θ) + h_eye') {
      quizFeedback.textContent = 'Not quite. The tangent gives the vertical rise; remember to include the eye height in the total.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    puzzleFormulaChosen = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = 'Correct. The formula combines the vertical rise with the height of the observation point.';
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    showPuzzleCalculation();
  }

  function beginTallTreeChallenge() {
    if (!phaseTwelveComplete || phaseThirteenComplete) return;
    if (currentPhase !== 13) heightAnswer.value = '';
    currentPhase = 13;
    currentLevel = 3;
    activeMeasurement = tallTreeReadings;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 13 / 25';
    siteLabel.textContent = 'FIELD SITE 04';
    sceneLocation.textContent = 'HIGHLAND FOREST RIDGE';
    canvas.setAttribute('aria-label', 'Forest scene with a tall tree, hypsometer, and horizontal survey baseline');
    objectiveText.textContent = 'Measure a tall tree';
    progressText.textContent = 'TALL TREE SURVEY';
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 13';
    lessonTitle.textContent = 'Measure a tall tree';
    lessonDescription.textContent = 'Survey the towering ridge tree from the marked level point. The horizontal distance is 26.0 m, its top is at an elevation angle of 32°, and your eye height is 1.7 m.';
    lessonSubhead.textContent = 'LEVEL 03 FIELD READINGS';
    lessonDetail.textContent = 'Find the vertical rise above the hypsometer, then include your eye height to estimate the tree’s full height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the tall tree’s total height ';
    formulaNote.textContent = 'Use H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = tallTreeCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !tallTreeCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !tallTreeCorrect;
    lessonDoneText.textContent = 'Finish tall tree survey';
    nextPhaseButton.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function beginTowerChallenge() {
    if (!phaseThirteenComplete || phaseFourteenComplete) return;
    if (currentPhase !== 14) heightAnswer.value = '';
    currentPhase = 14;
    currentLevel = 3;
    activeMeasurement = towerReadings;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 14 / 25';
    siteLabel.textContent = 'FIELD SITE 05';
    sceneLocation.textContent = 'CLOUDLINE LOOKOUT';
    canvas.setAttribute('aria-label', 'Forest ridge scene with a lookout tower, hypsometer, and horizontal survey baseline');
    objectiveText.textContent = 'Measure the tower';
    progressText.textContent = 'LOOKOUT TOWER SURVEY';
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 14';
    lessonTitle.textContent = 'Measure a tower';
    lessonDescription.textContent = 'From the level observation point, the lookout tower is 35.0 m away. Its top is at an elevation angle of 28°, and your eye height is 1.7 m.';
    lessonSubhead.textContent = 'TOWER FIELD READINGS';
    lessonDetail.textContent = 'Use the tangent ratio to find the tower’s rise above your eye, then add your eye height for its total height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the tower’s total height ';
    formulaNote.textContent = 'Use H = d · tan(θ) + h_eye, then enter your estimate in metres.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = towerCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !towerCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDone.hidden = !towerCorrect;
    lessonDoneText.textContent = 'Finish tower measurement';
    nextPhaseButton.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function showAnglePuzzleStep() {
    const scenario = anglePuzzleScenarios[anglePuzzleStep];
    activeMeasurement = scenario.readings;
    progressText.textContent = `ANGLE PUZZLES ${anglePuzzleStep + 1}/${anglePuzzleScenarios.length}`;
    lessonTitle.textContent = `Find the angle: ${scenario.target}`;
    lessonDescription.textContent = `The ${scenario.target} is ${activeMeasurement.distance}.0 m from the survey point. Its total height is ${scenario.height} m, and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m. Which angle of elevation matches the sightline?`;
    lessonSubhead.textContent = `ANGLE PUZZLE ${anglePuzzleStep + 1} OF ${anglePuzzleScenarios.length}`;
    lessonDetail.textContent = 'Subtract eye height from total height to get the vertical rise, then use inverse tangent to find the angle from the horizontal.';
    formulaNote.textContent = 'θ = tan⁻¹((H − h_eye) ÷ d)';
    canvas.setAttribute('aria-label', anglePuzzleStep === 0
      ? 'Forest scene showing the measured tall tree and its sightline'
      : 'Forest ridge scene showing the measured lookout tower and its sightline');
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', `Choose the elevation angle for the ${scenario.target}`);
    for (const choice of scenario.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.disabled = anglePuzzleAnswered;
      if (anglePuzzleAnswered && choice === scenario.answer) button.classList.add('is-correct');
      button.addEventListener('click', () => answerAnglePuzzle(button, choice));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.classList.toggle('is-correct', anglePuzzleAnswered);
    quizFeedback.hidden = !anglePuzzleAnswered;
    if (anglePuzzleAnswered) {
      const calculatedAngle = Math.atan((scenario.height - activeMeasurement.eyeHeight) / activeMeasurement.distance) * 180 / Math.PI;
      quizFeedback.textContent = `Correct. θ = tan⁻¹((${scenario.height} − ${activeMeasurement.eyeHeight.toFixed(1)}) ÷ ${activeMeasurement.distance}) ≈ ${calculatedAngle.toFixed(1)}°, so the closest reading is ${scenario.answer}.`;
    } else {
      quizFeedback.textContent = '';
    }
    lessonDoneText.textContent = anglePuzzleStep < anglePuzzleScenarios.length - 1 ? 'Next angle puzzle' : 'Finish angle puzzles';
    lessonDone.hidden = !anglePuzzleAnswered;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginAnglePuzzle() {
    if (!phaseFourteenComplete || phaseFifteenComplete) return;
    if (currentPhase !== 15) {
      anglePuzzleStep = 0;
      anglePuzzleAnswered = false;
    }
    currentPhase = 15;
    currentLevel = 3;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 15 / 25';
    siteLabel.textContent = 'FIELD SITE 05';
    sceneLocation.textContent = 'CLOUDLINE LOOKOUT';
    objectiveText.textContent = 'Solve the angle-based puzzles';
    progressText.textContent = `ANGLE PUZZLES ${anglePuzzleStep + 1}/${anglePuzzleScenarios.length}`;
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 15';
    lessonSubhead.textContent = 'SOLVE FOR THE MISSING ANGLE';
    lessonDetail.textContent = 'Use the inverse tangent relationship: θ = tan⁻¹((H − h_eye) ÷ d). The height above your eye is the vertical side of the triangle.';
    lessonFormula.hidden = true;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    lessonDone.hidden = true;
    nextPhaseButton.hidden = true;
    showAnglePuzzleStep();
  }

  function answerAnglePuzzle(selectedButton, choice) {
    if (anglePuzzleAnswered) return;
    const scenario = anglePuzzleScenarios[anglePuzzleStep];
    if (choice !== scenario.answer) {
      quizFeedback.textContent = 'Not quite. First subtract eye height from total height, then use inverse tangent. Try another angle.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    anglePuzzleAnswered = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    const calculatedAngle = Math.atan((scenario.height - activeMeasurement.eyeHeight) / activeMeasurement.distance) * 180 / Math.PI;
    quizFeedback.textContent = `Correct. θ = tan⁻¹((${scenario.height} − ${activeMeasurement.eyeHeight.toFixed(1)}) ÷ ${activeMeasurement.distance}) ≈ ${calculatedAngle.toFixed(1)}°, so the closest reading is ${scenario.answer}.`;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function showMeasurementMistake() {
    const mistake = measurementMistakes[mistakePuzzleStep];
    progressText.textContent = `MEASUREMENT ERRORS ${mistakePuzzleStep + 1}/${measurementMistakes.length}`;
    lessonTitle.textContent = mistake.title;
    lessonDescription.textContent = mistake.prompt;
    lessonSubhead.textContent = `MEASUREMENT ERROR ${mistakePuzzleStep + 1} OF ${measurementMistakes.length}`;
    lessonDetail.textContent = 'Check that the observation distance, angle reference, and eye height are used in the right way.';
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    canvas.setAttribute('aria-label', 'Lookout tower survey scene for identifying a measurement mistake');
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', `Choose the correction for: ${mistake.title}`);
    for (const choice of mistake.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.disabled = mistakePuzzleAnswered;
      if (mistakePuzzleAnswered && choice === mistake.answer) button.classList.add('is-correct');
      button.addEventListener('click', () => answerMeasurementMistake(button, choice));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.textContent = mistakePuzzleAnswered ? mistake.explanation : '';
    quizFeedback.classList.toggle('is-correct', mistakePuzzleAnswered);
    quizFeedback.hidden = !mistakePuzzleAnswered;
    lessonDoneText.textContent = mistakePuzzleStep < measurementMistakes.length - 1 ? 'Check the next mistake' : 'Finish error check';
    lessonDone.hidden = !mistakePuzzleAnswered;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginMeasurementMistakes() {
    if (!phaseFifteenComplete || phaseSixteenComplete) return;
    if (currentPhase !== 16) {
      mistakePuzzleStep = 0;
      mistakePuzzleAnswered = false;
    }
    currentPhase = 16;
    currentLevel = 3;
    activeMeasurement = towerReadings;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 16 / 25';
    siteLabel.textContent = 'FIELD SITE 05';
    sceneLocation.textContent = 'CLOUDLINE LOOKOUT';
    objectiveText.textContent = 'Correct the measurement mistakes';
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 16';
    lessonDetail.textContent = 'Review the field notes and choose the correction that makes each measurement reliable.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    measurementFeedback.hidden = true;
    measurementHint.hidden = true;
    showMeasurementMistake();
  }

  function answerMeasurementMistake(selectedButton, choice) {
    if (mistakePuzzleAnswered) return;
    const mistake = measurementMistakes[mistakePuzzleStep];
    if (choice !== mistake.answer) {
      quizFeedback.textContent = 'That correction would leave the measurement error in place. Review the field notes and try again.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    mistakePuzzleAnswered = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = mistake.explanation;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function updateTimedChallengeTimerDisplay() {
    timedChallengeTimeRemaining.textContent = String(timedChallengeRemaining);
    timedChallengeTimer.setAttribute('aria-label', `Time remaining: ${timedChallengeRemaining} seconds`);
    timedChallengeTimer.classList.toggle('is-urgent', timedChallengeRemaining <= 15);
  }

  function stopTimedChallengeTimer() {
    if (timedChallengeTimerId !== null) {
      window.clearInterval(timedChallengeTimerId);
      timedChallengeTimerId = null;
    }
  }

  function showTimedChallengeTimeout() {
    lessonTitle.textContent = 'Time is up';
    lessonDescription.textContent = `You completed ${timedChallengeStep} of ${timedChallengeScenarios.length} surveys. Restart to try the full challenge again.`;
    lessonSubhead.textContent = 'CHALLENGE OVER';
    lessonDetail.textContent = 'Use H = d · tan(θ) + h_eye to solve each survey before the 90-second clock expires.';
    lessonFormula.hidden = false;
    formulaNote.hidden = true;
    principleDemo.hidden = true;
    measurementForm.hidden = true;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    heightResult.hidden = true;
    lessonDoneText.textContent = 'Restart timed challenge';
    lessonDone.hidden = false;
    objectiveText.textContent = `Challenge expired · ${timedChallengeStep}/${timedChallengeScenarios.length} complete`;
    progressText.textContent = 'TIME EXPIRED';
  }

  function showTimedChallengeStep() {
    const scenario = timedChallengeScenarios[timedChallengeStep];
    activeMeasurement = scenario.readings;
    objectiveText.textContent = 'Beat the 90-second survey clock';
    progressText.textContent = `TIMED SURVEY ${timedChallengeStep + 1}/${timedChallengeScenarios.length}`;
    lessonTitle.textContent = `Timed survey ${timedChallengeStep + 1}: ${scenario.target}`;
    lessonDescription.textContent = `Measure the ${scenario.target}: horizontal distance ${activeMeasurement.distance}.0 m, angle of elevation ${activeMeasurement.angle}°, and eye height ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    lessonSubhead.textContent = `RAPID HEIGHT CHALLENGE ${timedChallengeStep + 1} OF ${timedChallengeScenarios.length}`;
    lessonDetail.textContent = 'Calculate the total height using the field readings. The clock keeps running between surveys.';
    canvas.setAttribute('aria-label', `Timed survey scene showing the ${scenario.target} and its sightline`);
    measurementQuestionLabel.firstChild.textContent = `Enter the ${scenario.target}’s total height `;
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = timedChallengeCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !timedChallengeCorrect;
    measurementFeedback.hidden = !timedChallengeCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = timedChallengeStep < timedChallengeScenarios.length - 1
      ? 'Next timed survey'
      : 'Finish timed challenge';
    lessonDone.hidden = !timedChallengeCorrect;
    timedChallengeTimer.hidden = false;
    updateTimedChallengeTimerDisplay();
    lessonCard.hidden = false;
  }

  function startTimedChallengeTimer() {
    if (timedChallengeTimerId !== null) return;
    timedChallengeTimerId = window.setInterval(() => {
      timedChallengeRemaining = Math.max(0, timedChallengeRemaining - 1);
      updateTimedChallengeTimerDisplay();
      if (timedChallengeRemaining !== 0) return;

      stopTimedChallengeTimer();
      timedChallengeExpired = true;
      if (lessonCard.hidden) {
        objectiveText.textContent = `Challenge expired · ${timedChallengeStep}/${timedChallengeScenarios.length} complete`;
        nextPhaseButton.textContent = 'Restart timed challenge →';
        nextPhaseButton.hidden = false;
      } else {
        showTimedChallengeTimeout();
      }
    }, 1000);
  }

  function beginTimedPhysicsChallenge() {
    if (!phaseSixteenComplete || phaseSeventeenComplete) return;
    if (currentPhase !== 17 || timedChallengeExpired) {
      stopTimedChallengeTimer();
      timedChallengeStep = 0;
      timedChallengeCorrect = false;
      timedChallengeRemaining = timedChallengeDuration;
      timedChallengeExpired = false;
      heightAnswer.value = '';
    }
    currentPhase = 17;
    currentLevel = 3;
    activeMeasurement = timedChallengeScenarios[timedChallengeStep].readings;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 17 / 25';
    siteLabel.textContent = 'FIELD SITE 05';
    sceneLocation.textContent = 'CLOUDLINE LOOKOUT';
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 17';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    measurementFeedback.hidden = true;
    nextPhaseButton.hidden = true;
    player.x = 455;
    timedChallengeTimer.hidden = false;
    showTimedChallengeStep();
    startTimedChallengeTimer();
  }

  function showMultiObjectMeasurement() {
    const scenario = multiObjectScenarios[multiObjectStep];
    activeMeasurement = scenario.readings;
    objectiveText.textContent = 'Measure and compare the ridge targets';
    progressText.textContent = `OBJECT SURVEY ${multiObjectStep + 1}/${multiObjectScenarios.length}`;
    lessonTitle.textContent = `Measure the ${scenario.target}`;
    lessonDescription.textContent = `Survey the ${scenario.target}: horizontal distance ${activeMeasurement.distance}.0 m, angle of elevation ${activeMeasurement.angle}°, and eye height ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    lessonSubhead.textContent = `OBJECT ${multiObjectStep + 1} OF ${multiObjectScenarios.length}`;
    lessonDetail.textContent = 'Calculate each target’s total height. You will compare all three measured heights at the end.';
    canvas.setAttribute('aria-label', `Multi-object survey scene showing the ${scenario.target}`);
    measurementQuestionLabel.firstChild.textContent = `Enter the ${scenario.target}’s total height `;
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = multiObjectCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !multiObjectCorrect;
    measurementFeedback.hidden = !multiObjectCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = multiObjectStep < multiObjectScenarios.length - 1
      ? 'Measure the next object'
      : 'Compare all three objects';
    lessonDone.hidden = !multiObjectCorrect;
    timedChallengeTimer.hidden = true;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function showMultiObjectComparison() {
    const tallestIndex = multiObjectResults.indexOf(Math.max(...multiObjectResults));
    const results = multiObjectScenarios.map((scenario, index) => `${scenario.target}: ${multiObjectResults[index].toFixed(1)} m`);
    activeMeasurement = multiObjectScenarios[multiObjectScenarios.length - 1].readings;
    objectiveText.textContent = 'Compare the three measured heights';
    progressText.textContent = 'FIND THE TALLEST OBJECT';
    lessonTitle.textContent = 'Which target is tallest?';
    lessonDescription.textContent = `${results.join(' · ')}. Select the greatest total height.`;
    lessonSubhead.textContent = 'FINAL MULTI-OBJECT PUZZLE';
    lessonDetail.textContent = 'Compare the calculated total heights—not the rise above eye level.';
    canvas.setAttribute('aria-label', 'Final comparison scene showing the summit pine and survey baseline');
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = true;
    measurementForm.hidden = true;
    heightResult.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose the tallest measured object');
    for (let index = 0; index < multiObjectScenarios.length; index += 1) {
      const scenario = multiObjectScenarios[index];
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `${scenario.target} — ${multiObjectResults[index].toFixed(1)} m`;
      button.disabled = multiObjectComparisonCorrect;
      if (multiObjectComparisonCorrect && index === tallestIndex) button.classList.add('is-correct');
      button.addEventListener('click', () => answerTallestObject(button, index, tallestIndex));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.hidden = !multiObjectComparisonCorrect;
    quizFeedback.classList.toggle('is-correct', multiObjectComparisonCorrect);
    if (multiObjectComparisonCorrect) {
      quizFeedback.textContent = `Correct. The ${multiObjectScenarios[tallestIndex].target} is tallest at ${multiObjectResults[tallestIndex].toFixed(1)} m.`;
    } else {
      quizFeedback.textContent = '';
    }
    lessonDoneText.textContent = 'Finish multi-object puzzle';
    lessonDone.hidden = !multiObjectComparisonCorrect;
    timedChallengeTimer.hidden = true;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginMultiObjectPuzzle() {
    if (!phaseSeventeenComplete || phaseEighteenComplete) return;
    if (currentPhase !== 18) {
      multiObjectStep = 0;
      multiObjectCorrect = false;
      multiObjectComparisonCorrect = false;
      multiObjectResults.length = 0;
      heightAnswer.value = '';
    }
    currentPhase = 18;
    currentLevel = 3;
    levelLabel.textContent = 'LEVEL 03';
    levelSubtitle.textContent = 'PHYSICS CHALLENGE';
    phaseLabel.textContent = 'PHASE 18 / 25';
    siteLabel.textContent = 'FIELD SITE 05';
    sceneLocation.textContent = 'CLOUDLINE LOOKOUT';
    lessonEyebrow.textContent = 'LEVEL 03 · PHASE 18';
    lessonDetail.textContent = 'Measure every target before comparing their total heights.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    measurementFeedback.hidden = true;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    player.x = 455;
    if (multiObjectStep < multiObjectScenarios.length) {
      showMultiObjectMeasurement();
    } else {
      showMultiObjectComparison();
    }
  }

  function answerTallestObject(selectedButton, selectedIndex, tallestIndex) {
    if (multiObjectComparisonCorrect) return;
    if (selectedIndex !== tallestIndex) {
      quizFeedback.textContent = 'Not quite. Compare the three total heights, including each observer’s eye height.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    multiObjectComparisonCorrect = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = `Correct. The ${multiObjectScenarios[tallestIndex].target} is tallest at ${multiObjectResults[tallestIndex].toFixed(1)} m.`;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function showAdvancedHeightStep() {
    activeMeasurement = advancedSurveyReadings;
    objectiveText.textContent = 'Complete the advanced tower survey';
    progressText.textContent = 'ADVANCED SURVEY 1/2';
    lessonTitle.textContent = 'Find the observatory height';
    lessonDescription.textContent = `From station A, the observatory is ${activeMeasurement.distance}.0 m away. The sighting angle is ${activeMeasurement.angle}°, and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    lessonSubhead.textContent = 'FIRST-STATION MEASUREMENT';
    lessonDetail.textContent = 'Calculate the tower’s total height using the tangent ratio, including the observer’s eye height.';
    canvas.setAttribute('aria-label', 'High ridge observatory tower with the first survey baseline and sightline');
    measurementQuestionLabel.firstChild.textContent = 'Calculate the observatory’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = advancedHeightCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !advancedHeightCorrect;
    measurementFeedback.hidden = !advancedHeightCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Verify from the second station';
    lessonDone.hidden = !advancedHeightCorrect;
    timedChallengeTimer.hidden = true;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function showAdvancedAngleStep() {
    activeMeasurement = advancedSurveyCheckReadings;
    objectiveText.textContent = 'Verify the tower from a second station';
    progressText.textContent = 'ADVANCED SURVEY 2/2';
    lessonTitle.textContent = 'Cross-check the height';
    lessonDescription.textContent = `Your first station gave a tower height of ${advancedSurveyRoundedHeight.toFixed(1)} m. At station B, the horizontal distance is ${activeMeasurement.distance}.0 m and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m. Which angle should the filament show?`;
    lessonSubhead.textContent = 'SECOND-STATION VERIFICATION';
    lessonDetail.textContent = 'Use inverse tangent with the tower height above the observer. Choose the closest whole-degree reading.';
    canvas.setAttribute('aria-label', 'High ridge observatory tower with the second survey baseline and sightline');
    lessonFormula.hidden = true;
    formulaNote.hidden = false;
    formulaNote.textContent = 'θ = tan⁻¹((H − h_eye) ÷ d)';
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    measurementHint.hidden = true;
    heightResult.hidden = true;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose the second-station angle of elevation');
    for (const choice of advancedSurveyAngleChoices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.disabled = advancedAngleCorrect;
      if (advancedAngleCorrect && choice === advancedSurveyAngleAnswer) button.classList.add('is-correct');
      button.addEventListener('click', () => answerAdvancedSurveyAngle(button, choice));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.classList.toggle('is-correct', advancedAngleCorrect);
    quizFeedback.hidden = !advancedAngleCorrect;
    quizFeedback.textContent = advancedAngleCorrect
      ? `Correct. θ = tan⁻¹((${advancedSurveyRoundedHeight.toFixed(1)} − ${activeMeasurement.eyeHeight.toFixed(1)}) ÷ ${activeMeasurement.distance}) ≈ ${advancedSurveyAngle.toFixed(1)}°, so ${advancedSurveyAngleAnswer} is the closest reading.`
      : '';
    lessonDoneText.textContent = 'Finish advanced challenge';
    lessonDone.hidden = !advancedAngleCorrect;
    timedChallengeTimer.hidden = true;
    nextPhaseButton.hidden = true;
    lessonCard.hidden = false;
  }

  function beginAdvancedChallenge() {
    if (!phaseEighteenComplete || phaseNineteenComplete) return;
    if (currentPhase !== 19) {
      advancedChallengeStep = 0;
      advancedHeightCorrect = false;
      advancedAngleCorrect = false;
      heightAnswer.value = '';
    }
    currentPhase = 19;
    currentLevel = 4;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 19 / 25';
    siteLabel.textContent = 'FIELD SITE 06';
    sceneLocation.textContent = 'HIGH RIDGE OBSERVATORY';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 19';
    player.x = 455;
    timedChallengeTimer.hidden = true;
    if (advancedChallengeStep === 0) {
      showAdvancedHeightStep();
    } else {
      showAdvancedAngleStep();
    }
  }

  function answerAdvancedSurveyAngle(selectedButton, choice) {
    if (advancedAngleCorrect) return;
    if (choice !== advancedSurveyAngleAnswer) {
      quizFeedback.textContent = 'Not quite. Use the tower height minus eye height as the vertical rise, then apply inverse tangent.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    advancedAngleCorrect = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = `Correct. θ = tan⁻¹((${advancedSurveyRoundedHeight.toFixed(1)} − ${advancedSurveyCheckReadings.eyeHeight.toFixed(1)}) ÷ ${advancedSurveyCheckReadings.distance}) ≈ ${advancedSurveyAngle.toFixed(1)}°, so ${advancedSurveyAngleAnswer} is the closest reading.`;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function beginLargeBuildingChallenge() {
    if (!phaseNineteenComplete || phaseTwentyComplete) return;
    if (currentPhase !== 20) heightAnswer.value = '';
    currentPhase = 20;
    currentLevel = 4;
    activeMeasurement = largeBuildingReadings;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 20 / 25';
    siteLabel.textContent = 'FIELD SITE 07';
    sceneLocation.textContent = 'HIGH RIDGE DISTRICT';
    canvas.setAttribute('aria-label', 'Large observatory building and hypsometer sightline from the survey station');
    objectiveText.textContent = 'Measure the large building';
    progressText.textContent = 'LARGE BUILDING SURVEY';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 20';
    lessonTitle.textContent = 'Measure the large building';
    lessonDescription.textContent = `The observatory is ${activeMeasurement.distance}.0 m from the marked station. Its roof is sighted at ${activeMeasurement.angle}°, and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    lessonSubhead.textContent = 'MASTER FIELD READINGS';
    lessonDetail.textContent = 'Use the horizontal distance, elevation angle, and eye height to calculate the building’s full height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the large building’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = !largeBuildingCorrect;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = largeBuildingCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !largeBuildingCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Finish large building survey';
    lessonDone.hidden = !largeBuildingCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function beginTallMonumentChallenge() {
    if (!phaseTwentyComplete || phaseTwentyOneComplete) return;
    if (currentPhase !== 21) heightAnswer.value = '';
    currentPhase = 21;
    currentLevel = 4;
    activeMeasurement = monumentReadings;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 21 / 25';
    siteLabel.textContent = 'FIELD SITE 08';
    sceneLocation.textContent = 'MEMORIAL RIDGE';
    canvas.setAttribute('aria-label', 'Tall stone monument with a measured horizontal baseline and hypsometer sightline');
    objectiveText.textContent = 'Measure the tall monument';
    progressText.textContent = 'MONUMENT SURVEY';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 21';
    lessonTitle.textContent = 'Measure the tall monument';
    lessonDescription.textContent = `The monument is ${activeMeasurement.distance}.0 m from the survey station. Its summit is sighted at ${activeMeasurement.angle}°, and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m.`;
    lessonSubhead.textContent = 'MASTER FIELD READINGS';
    lessonDetail.textContent = 'Find the rise above the hypsometer, then add your eye height to get the monument’s full height.';
    measurementQuestionLabel.firstChild.textContent = 'Calculate the monument’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementFeedback.hidden = !monumentCorrect;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementSubmit.hidden = monumentCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !monumentCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Finish monument survey';
    lessonDone.hidden = !monumentCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    player.x = 455;
    lessonCard.hidden = false;
  }

  function showDifficultRiseStep() {
    activeMeasurement = difficultCalculationReadings;
    objectiveText.textContent = 'Solve the monument height calculation';
    progressText.textContent = 'DIFFICULT CALCULATION 1/2';
    lessonTitle.textContent = 'Find the vertical rise';
    lessonDescription.textContent = `The monument is ${activeMeasurement.distance}.0 m away, the elevation angle is ${activeMeasurement.angle}°, and your eye height is ${activeMeasurement.eyeHeight.toFixed(1)} m. First calculate only the rise above your eye.`;
    lessonSubhead.textContent = 'STEP 1 · TANGENT RISE';
    lessonDetail.textContent = 'Do not add your eye height yet. Keep that measurement for the final step.';
    canvas.setAttribute('aria-label', 'Monument sightline and horizontal baseline for the first calculation step');
    lessonFormula.hidden = true;
    formulaNote.hidden = false;
    formulaNote.textContent = 'R = d · tan(θ)';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementQuestionLabel.firstChild.textContent = 'Calculate the vertical rise above eye level ';
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementHint.textContent = 'Use R = d × tan(θ). Do not add eye height until the next step.';
    measurementSubmit.hidden = difficultRiseCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = true;
    measurementFeedback.hidden = !difficultRiseCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Add eye height to continue';
    lessonDone.hidden = !difficultRiseCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function showDifficultTotalStep() {
    activeMeasurement = difficultCalculationReadings;
    objectiveText.textContent = 'Finish the monument height calculation';
    progressText.textContent = 'DIFFICULT CALCULATION 2/2';
    lessonTitle.textContent = 'Add eye height for the total';
    lessonDescription.textContent = `Your calculated rise was ${difficultRiseEntered.toFixed(1)} m. Add the hypsometer’s ${activeMeasurement.eyeHeight.toFixed(1)} m eye height to find the monument’s full height.`;
    lessonSubhead.textContent = 'STEP 2 · TOTAL HEIGHT';
    lessonDetail.textContent = 'A height measured from eye level is only the vertical rise. Include the instrument’s height above the ground.';
    canvas.setAttribute('aria-label', 'Monument sightline and horizontal baseline for the final total-height calculation');
    lessonFormula.hidden = true;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = R + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementQuestionLabel.firstChild.textContent = 'Calculate the monument’s total height ';
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    measurementHint.textContent = 'Add the observer’s eye height to the vertical rise: H = R + h_eye.';
    measurementSubmit.hidden = difficultTotalCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !difficultTotalCorrect;
    measurementFeedback.hidden = !difficultTotalCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Finish difficult calculation';
    lessonDone.hidden = !difficultTotalCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function beginDifficultCalculationChallenge() {
    if (!phaseTwentyOneComplete || phaseTwentyTwoComplete) return;
    if (currentPhase !== 22) {
      difficultCalculationStep = 0;
      difficultRiseCorrect = false;
      difficultTotalCorrect = false;
      difficultRiseEntered = 0;
      heightAnswer.value = '';
    }
    currentPhase = 22;
    currentLevel = 4;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 22 / 25';
    siteLabel.textContent = 'FIELD SITE 09';
    sceneLocation.textContent = 'MEMORIAL RIDGE';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 22';
    player.x = 455;
    timedChallengeTimer.hidden = true;
    if (difficultCalculationStep === 0) {
      showDifficultRiseStep();
    } else {
      showDifficultTotalStep();
    }
  }

  function showHiddenMeasurementClue() {
    const clue = hiddenMeasurementClues[hiddenChallengeStep];
    activeMeasurement = smallTreeReadings;
    objectiveText.textContent = 'Recover the hidden measurement clues';
    progressText.textContent = `HIDDEN CLUE ${hiddenChallengeStep + 1}/${hiddenMeasurementClues.length}`;
    lessonTitle.textContent = clue.title;
    lessonDescription.textContent = clue.prompt;
    lessonSubhead.textContent = `FIELD NOTE ${hiddenChallengeStep + 1} OF ${hiddenMeasurementClues.length}`;
    lessonDetail.textContent = 'Read each concealed field note, recover its measurement, then use all three readings to calculate the monument height.';
    canvas.setAttribute('aria-label', 'Hazy monument scene with the survey readings hidden');
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = true;
    measurementForm.hidden = true;
    measurementHint.hidden = true;
    heightResult.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', `Choose the hidden ${clue.key} measurement`);
    for (const choice of clue.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.disabled = hiddenClueCorrect;
      if (hiddenClueCorrect && choice === clue.answer) button.classList.add('is-correct');
      button.addEventListener('click', () => answerHiddenMeasurementClue(button, choice));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.classList.toggle('is-correct', hiddenClueCorrect);
    quizFeedback.hidden = !hiddenClueCorrect;
    quizFeedback.textContent = hiddenClueCorrect ? clue.explanation : '';
    lessonDoneText.textContent = hiddenChallengeStep < hiddenMeasurementClues.length - 1
      ? 'Reveal the next hidden clue'
      : 'Use the hidden measurements';
    lessonDone.hidden = !hiddenClueCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function showHiddenMeasurementForm() {
    activeMeasurement = hiddenChallengeReadings;
    objectiveText.textContent = 'Calculate the hidden monument height';
    progressText.textContent = 'HIDDEN MEASUREMENTS FOUND';
    lessonTitle.textContent = 'Solve the concealed survey';
    lessonDescription.textContent = `The hidden readings are ${activeMeasurement.distance}.0 m, ${activeMeasurement.angle}°, and ${activeMeasurement.eyeHeight.toFixed(1)} m eye height. Calculate the monument’s total height.`;
    lessonSubhead.textContent = 'FINAL HIDDEN MEASUREMENT';
    lessonDetail.textContent = 'Combine the recovered horizontal distance, angle of elevation, and eye height.';
    canvas.setAttribute('aria-label', 'Revealed monument with the recovered survey baseline and sightline');
    measurementQuestionLabel.firstChild.textContent = 'Calculate the hidden monument’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    heightResult.hidden = !hiddenMeasurementCorrect;
    measurementFeedback.hidden = !hiddenMeasurementCorrect;
    measurementSubmit.hidden = hiddenMeasurementCorrect;
    distanceSlider.max = String(activeMeasurement.distance);
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = 'Finish hidden measurement challenge';
    lessonDone.hidden = !hiddenMeasurementCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function beginHiddenMeasurementChallenge() {
    if (!phaseTwentyTwoComplete || phaseTwentyThreeComplete) return;
    if (currentPhase !== 23) {
      hiddenChallengeStep = 0;
      hiddenClueCorrect = false;
      hiddenMeasurementCorrect = false;
      hiddenChallengeReadings.distance = 0;
      hiddenChallengeReadings.angle = 0;
      hiddenChallengeReadings.eyeHeight = 0;
      heightAnswer.value = '';
    }
    currentPhase = 23;
    currentLevel = 4;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 23 / 25';
    siteLabel.textContent = 'FIELD SITE 10';
    sceneLocation.textContent = 'SHROUDED MEMORIAL RIDGE';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 23';
    player.x = 455;
    timedChallengeTimer.hidden = true;
    if (hiddenChallengeStep < hiddenMeasurementClues.length) {
      showHiddenMeasurementClue();
    } else {
      showHiddenMeasurementForm();
    }
  }

  function answerHiddenMeasurementClue(selectedButton, choice) {
    if (hiddenClueCorrect) return;
    const clue = hiddenMeasurementClues[hiddenChallengeStep];
    if (choice !== clue.answer) {
      quizFeedback.textContent = 'Not quite. Re-read the field note and check how it relates to each measurement choice.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    hiddenChallengeReadings[clue.key] = clue.value;
    hiddenClueCorrect = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = clue.explanation;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function showFinalExamQuestion() {
    const question = finalExamQuestions[finalExamStep];
    const isHeightQuestion = question.type === 'height';
    activeMeasurement = finalExamStep === 3 ? finalExamAngleReadings : finalExamHeightReadings;
    objectiveText.textContent = 'Complete the final physics examination';
    progressText.textContent = `FINAL EXAM ${finalExamStep + 1}/${finalExamQuestions.length} · SCORE ${finalExamScore}`;
    lessonTitle.textContent = question.title;
    lessonDescription.textContent = question.prompt;
    lessonSubhead.textContent = `FINAL EXAM QUESTION ${finalExamStep + 1} OF ${finalExamQuestions.length}`;
    lessonDetail.textContent = 'Answer each question correctly to complete the Master Hypsometer examination. You may retry incorrect answers.';
    canvas.setAttribute('aria-label', isHeightQuestion
      ? 'Final exam tower survey with a visible horizontal baseline and sightline'
      : 'Final exam target scene with survey details concealed');
    lessonFormula.hidden = !isHeightQuestion;
    formulaNote.hidden = !isHeightQuestion;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = !isHeightQuestion;
    measurementForm.hidden = !isHeightQuestion;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    heightResult.hidden = !isHeightQuestion || !finalExamQuestionCorrect;
    measurementFeedback.hidden = !isHeightQuestion || !finalExamQuestionCorrect;
    measurementSubmit.hidden = !isHeightQuestion || finalExamQuestionCorrect;
    if (isHeightQuestion) {
      measurementQuestionLabel.firstChild.textContent = `Calculate the ${question.target}’s total height `;
      distanceSlider.max = String(activeMeasurement.distance);
      distanceSlider.value = String(activeMeasurement.distance);
      distanceSlider.disabled = true;
      angleSlider.value = String(activeMeasurement.angle);
      angleSlider.disabled = true;
      updatePrincipleDemo();
    }

    if (isHeightQuestion) {
      quizOptions.hidden = true;
      quizFeedback.hidden = true;
    } else {
      quizOptions.replaceChildren();
      quizOptions.setAttribute('aria-label', `Choose the answer to ${question.title}`);
      for (const choice of question.choices) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = choice;
        button.disabled = finalExamQuestionCorrect;
        if (finalExamQuestionCorrect && choice === question.answer) button.classList.add('is-correct');
        button.addEventListener('click', () => answerFinalExamChoice(button, choice));
        quizOptions.appendChild(button);
      }
      quizOptions.hidden = false;
      quizFeedback.classList.toggle('is-correct', finalExamQuestionCorrect);
      quizFeedback.hidden = !finalExamQuestionCorrect;
      quizFeedback.textContent = finalExamQuestionCorrect ? question.explanation : '';
    }

    lessonDoneText.textContent = finalExamStep < finalExamQuestions.length - 1
      ? 'Continue the examination'
      : 'Submit final examination';
    lessonDone.hidden = !finalExamQuestionCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function beginFinalPhysicsExam() {
    if (!phaseTwentyThreeComplete || phaseTwentyFourComplete) return;
    if (currentPhase !== 24) {
      finalExamStep = 0;
      finalExamQuestionCorrect = false;
      finalExamScore = 0;
      heightAnswer.value = '';
    }
    currentPhase = 24;
    currentLevel = 4;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 24 / 25';
    siteLabel.textContent = 'FIELD SITE 11';
    sceneLocation.textContent = 'MASTER EXAM GROUNDS';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 24';
    showFinalExamQuestion();
  }

  function answerFinalExamChoice(selectedButton, choice) {
    if (finalExamQuestionCorrect) return;
    const question = finalExamQuestions[finalExamStep];
    if (choice !== question.answer) {
      quizFeedback.textContent = 'Not quite. Review the question and try another answer.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    finalExamQuestionCorrect = true;
    finalExamScore += 1;
    progressText.textContent = `FINAL EXAM ${finalExamStep + 1}/${finalExamQuestions.length} · SCORE ${finalExamScore}`;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = question.explanation;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function showFinalBossStation() {
    const readings = finalBossReadings[finalBossStep];
    activeMeasurement = readings;
    objectiveText.textContent = 'Measure the Canopy Guardian from two stations';
    progressText.textContent = `FINAL BOSS ${finalBossScore}/3 · STATION ${readings.station}`;
    lessonTitle.textContent = `Station ${readings.station} · Measure the guardian`;
    lessonDescription.textContent = `From station ${readings.station}, the Canopy Guardian is ${readings.distance}.0 m away. The elevation angle is ${readings.angle}°, and your eye height is ${readings.eyeHeight.toFixed(1)} m. Calculate its total height.`;
    lessonSubhead.textContent = `FINAL BOSS · STATION ${readings.station}`;
    lessonDetail.textContent = 'Use the tangent ratio, include eye height, and record the result. The second station will verify your survey.';
    canvas.setAttribute('aria-label', `Canopy Guardian tree with station ${readings.station} measurement baseline and sightline`);
    measurementQuestionLabel.firstChild.textContent = 'Calculate the Canopy Guardian’s total height ';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'H = d · tan(θ) + h_eye';
    principleDemo.hidden = false;
    measurementForm.hidden = false;
    measurementHint.hidden = true;
    measurementHintButton.textContent = 'Show a hint';
    distanceSlider.max = String(readings.distance);
    distanceSlider.value = String(readings.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(readings.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    heightResult.hidden = !finalBossHeightCorrect;
    measurementFeedback.hidden = !finalBossHeightCorrect;
    measurementFeedback.classList.toggle('is-correct', finalBossHeightCorrect);
    measurementSubmit.hidden = finalBossHeightCorrect;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    lessonDoneText.textContent = readings.station === 'A' ? 'Proceed to station B' : 'Verify both station readings';
    lessonDone.hidden = !finalBossHeightCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function showFinalBossVerification() {
    activeMeasurement = finalBossReadings[1];
    const difference = Math.abs(finalBossMeasurements[0] - finalBossMeasurements[1]);
    objectiveText.textContent = 'Verify the two-station survey';
    progressText.textContent = `FINAL BOSS ${finalBossScore}/3 · MASTER CHECK`;
    lessonTitle.textContent = 'Do the readings agree?';
    lessonDescription.textContent = `Station A measured ${finalBossMeasurements[0].toFixed(1)} m and station B measured ${finalBossMeasurements[1].toFixed(1)} m. Are the estimates consistent within ${finalBossAgreementTolerance.toFixed(1)} m?`;
    lessonSubhead.textContent = 'FINAL BOSS · SURVEY VERIFICATION';
    lessonDetail.textContent = 'Two independent observations of the same object should give closely matching heights.';
    canvas.setAttribute('aria-label', 'Canopy Guardian tree during the final two-station survey verification');
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    formulaNote.textContent = 'Compare ΔH = |H_A − H_B|';
    principleDemo.hidden = true;
    measurementForm.hidden = true;
    measurementHint.hidden = true;
    heightResult.hidden = true;
    measurementFeedback.hidden = true;
    measurementSubmit.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose whether the final station readings are consistent');
    for (const choice of finalBossVerificationChoices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.disabled = finalBossVerificationCorrect;
      if (finalBossVerificationCorrect && choice === finalBossVerificationAnswer) button.classList.add('is-correct');
      button.addEventListener('click', () => answerFinalBossVerification(button, choice));
      quizOptions.appendChild(button);
    }
    quizOptions.hidden = false;
    quizFeedback.classList.toggle('is-correct', finalBossVerificationCorrect);
    quizFeedback.hidden = !finalBossVerificationCorrect;
    quizFeedback.textContent = finalBossVerificationCorrect
      ? `Correct. The estimates differ by ${difference.toFixed(2)} m, within the ${finalBossAgreementTolerance.toFixed(1)} m field tolerance. The mean survey height is ${((finalBossMeasurements[0] + finalBossMeasurements[1]) / 2).toFixed(1)} m.`
      : '';
    lessonDoneText.textContent = 'Claim Hypsometer Master title';
    lessonDone.hidden = !finalBossVerificationCorrect;
    nextPhaseButton.hidden = true;
    timedChallengeTimer.hidden = true;
    lessonCard.hidden = false;
  }

  function beginFinalBossChallenge() {
    if (!phaseTwentyFourComplete || phaseTwentyFiveComplete) return;
    if (currentPhase !== 25) {
      finalBossStep = 0;
      finalBossHeightCorrect = false;
      finalBossVerificationCorrect = false;
      finalBossScore = 0;
      finalBossMeasurements[0] = 0;
      finalBossMeasurements[1] = 0;
      heightAnswer.value = '';
    }
    currentPhase = 25;
    currentLevel = 4;
    levelLabel.textContent = 'LEVEL 04';
    levelSubtitle.textContent = 'MASTER HYPSOMETER';
    phaseLabel.textContent = 'PHASE 25 / 25';
    siteLabel.textContent = 'FIELD SITE 12';
    sceneLocation.textContent = 'THE CANOPY HEART';
    lessonEyebrow.textContent = 'LEVEL 04 · PHASE 25';
    player.x = 455;
    timedChallengeTimer.hidden = true;
    if (finalBossStep < finalBossReadings.length) {
      showFinalBossStation();
    } else {
      showFinalBossVerification();
    }
  }

  function answerFinalBossVerification(selectedButton, choice) {
    if (finalBossVerificationCorrect) return;
    if (choice !== finalBossVerificationAnswer) {
      quizFeedback.textContent = 'Not quite. Compare the difference between both station estimates with the field tolerance.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    finalBossVerificationCorrect = true;
    finalBossScore = 3;
    progressText.textContent = 'FINAL BOSS 3/3 · MASTER CHECK';
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    const difference = Math.abs(finalBossMeasurements[0] - finalBossMeasurements[1]);
    const meanHeight = (finalBossMeasurements[0] + finalBossMeasurements[1]) / 2;
    quizFeedback.textContent = `Correct. The estimates differ by ${difference.toFixed(2)} m, within the ${finalBossAgreementTolerance.toFixed(1)} m field tolerance. The mean survey height is ${meanHeight.toFixed(1)} m.`;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function beginObservationPointChallenge() {
    if (!phaseEightComplete || phaseNineComplete) return;
    currentPhase = 9;
    currentLevel = 2;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 09 / 25';
    siteLabel.textContent = 'FIELD SITE 03';
    sceneLocation.textContent = 'NORTH CAMPUS COURT';
    canvas.setAttribute('aria-label', 'Campus scene with three possible observation points around a small building');
    objectiveText.textContent = 'Find the correct observation point';
    progressText.textContent = 'CHOOSE A CLEAR SURVEY POINT';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 09';
    lessonTitle.textContent = 'Where should you stand?';
    lessonDescription.textContent = 'Choose the point that gives a level horizontal baseline and a clear view of both the roof and the base.';
    lessonSubhead.textContent = 'COMPARE THE MARKED POINTS';
    lessonDetail.textContent = 'Look for level ground, a measurable horizontal distance, and an unobstructed line of sight.';
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = true;
    heightResult.hidden = true;
    measurementForm.hidden = true;
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose the correct observation point');
    quizOptions.hidden = false;
    quizFeedback.textContent = '';
    quizFeedback.classList.remove('is-correct');
    quizFeedback.hidden = true;
    lessonDone.hidden = true;
    lessonDoneText.textContent = 'Finish observation point check';
    answerRevealed = false;
    nextPhaseButton.hidden = true;

    const points = [
      'A — Sloped curb: distance measured along the slope is not a horizontal baseline.',
      'B — Level sidewalk: clear sightline to the roof and base, with room to measure horizontally.',
      'C — Beside the planter: the building’s base is partly blocked.'
    ];
    for (const point of points) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = point;
      button.addEventListener('click', () => answerObservationPoint(button, point));
      quizOptions.appendChild(button);
    }

    lessonCard.hidden = false;
  }

  function beginDistanceLesson() {
    if (!phaseNineComplete || phaseTenComplete) return;
    currentPhase = 10;
    currentLevel = 2;
    activeMeasurement = buildingReadings;
    levelLabel.textContent = 'LEVEL 02';
    levelSubtitle.textContent = 'MEASUREMENT ADVENTURE';
    phaseLabel.textContent = 'PHASE 10 / 25';
    siteLabel.textContent = 'FIELD SITE 03';
    sceneLocation.textContent = 'NORTH CAMPUS COURT';
    canvas.setAttribute('aria-label', 'Campus scene showing the horizontal baseline from point B to the building');
    objectiveText.textContent = 'Identify the horizontal distance';
    progressText.textContent = 'FIND DISTANCE d';
    lessonEyebrow.textContent = 'LEVEL 02 · PHASE 10';
    lessonTitle.textContent = 'What does d measure?';
    lessonDescription.textContent = 'At observation point B, the tape measure reads 15.0 m to the building. In the height formula, identify which measurement is d.';
    lessonSubhead.textContent = 'READ THE BASELINE';
    lessonDetail.textContent = 'The dashed gold line runs horizontally from point B to the point directly below the roof. Compare it with the angled sightline and the vertical height.';
    formulaNote.textContent = 'd is the horizontal baseline distance from the observer to the target’s base.';
    lessonFormula.hidden = false;
    formulaNote.hidden = false;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    heightResult.hidden = true;
    distanceSlider.value = String(activeMeasurement.distance);
    distanceSlider.disabled = true;
    angleSlider.value = String(activeMeasurement.angle);
    angleSlider.disabled = true;
    updatePrincipleDemo();
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose what distance d represents');
    quizOptions.hidden = false;
    quizFeedback.textContent = '';
    quizFeedback.classList.remove('is-correct');
    quizFeedback.hidden = true;
    lessonDone.hidden = true;
    lessonDoneText.textContent = 'Finish distance lesson';
    answerRevealed = false;
    nextPhaseButton.hidden = true;

    const answers = [
      'A — The horizontal distance from point B to the point directly below the roof',
      'B — The diagonal line of sight from the instrument to the roof',
      'C — The vertical height from the ground to the roof'
    ];
    for (const answer of answers) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = answer;
      button.addEventListener('click', () => answerDistanceQuestion(button, answer));
      quizOptions.appendChild(button);
    }

    lessonCard.hidden = false;
  }

  function beginElevationLesson() {
    if (!phaseFourComplete || phaseFiveComplete) return;
    currentPhase = 5;
    phaseLabel.textContent = 'PHASE 05 / 25';
    objectiveText.textContent = 'Understand the angle of elevation';
    progressText.textContent = 'ANGLE OF ELEVATION';
    lessonEyebrow.textContent = 'LEVEL 01 · PHASE 05';
    lessonTitle.textContent = 'Where is the angle?';
    lessonDescription.textContent = 'When you look up from level ground to sight the top of a tree, the angle between your horizontal eye-level and upward line of sight is the angle of elevation.';
    lessonSubhead.textContent = 'WATCH THE SIGHTLINE';
    lessonDetail.textContent = 'Change the angle. The small arc at the observer marks θ, measured upward from the horizontal — not from the tree trunk.';
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = false;
    measurementForm.hidden = true;
    heightResult.hidden = true;
    distanceSlider.value = '12';
    distanceSlider.disabled = true;
    angleSlider.value = '10';
    angleSlider.disabled = false;
    updatePrincipleDemo();
    quizOptions.replaceChildren();
    quizOptions.setAttribute('aria-label', 'Choose the definition of angle of elevation');
    quizOptions.hidden = false;
    quizFeedback.textContent = '';
    quizFeedback.classList.remove('is-correct');
    quizFeedback.hidden = true;
    lessonDone.hidden = true;
    lessonDoneText.textContent = 'Finish angle lesson';
    answerRevealed = false;
    nextPhaseButton.hidden = true;

    const answers = [
      'The angle from the horizontal eye-level line up to the line of sight',
      'The angle between the tree trunk and the ground',
      'The horizontal distance from the observer to the tree'
    ];
    for (const answer of answers) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = answer;
      button.addEventListener('click', () => answerElevationQuestion(button, answer));
      quizOptions.appendChild(button);
    }

    lessonCard.hidden = false;
  }

  function openLesson() {
    const tool = getNearbyTool();
    if (!tool || !lessonCard.hidden) return;
    activeTool = tool;
    lessonCard.hidden = false;

    if (currentPhase === 1) {
      lessonSeen = true;
      objectiveText.textContent = 'Study the instrument';
      progressText.textContent = 'FIELD NOTES DISCOVERED';
      lessonDoneText.textContent = 'Continue to tool identification';
      quizOptions.hidden = true;
      quizFeedback.hidden = true;
      lessonFormula.hidden = false;
      formulaNote.hidden = false;
      return;
    }

    lessonEyebrow.textContent = `FIELD TOOL CHECK · ${identifiedTools.size + 1}/3`;
    lessonTitle.textContent = 'Name this instrument';
    lessonDescription.textContent = tool.clue;
    lessonSubhead.textContent = 'CHOOSE THE BEST MATCH';
    lessonDetail.textContent = 'Select the instrument that matches its job.';
    lessonFormula.hidden = true;
    formulaNote.hidden = true;
    principleDemo.hidden = true;
    quizFeedback.hidden = true;
    quizFeedback.classList.remove('is-correct');
    quizFeedback.textContent = '';
    quizOptions.setAttribute('aria-label', 'Choose the instrument name');
    quizOptions.replaceChildren();
    quizOptions.hidden = false;
    lessonDone.hidden = true;
    answerRevealed = false;

    for (const choice of tool.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice;
      button.addEventListener('click', () => answerToolQuestion(button, choice));
      quizOptions.appendChild(button);
    }
    objectiveText.textContent = `Identify the ${tool.name}`;
  }

  function answerToolQuestion(selectedButton, choice) {
    if (!activeTool || answerRevealed) return;
    if (choice !== activeTool.name) {
      quizFeedback.textContent = 'Not quite. Think about what this instrument measures, then try another answer.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    answerRevealed = true;
    identifiedTools.add(activeTool.id);
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = `Correct. ${activeTool.explanation}`;
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    updateToolObjective();
    lessonDone.hidden = false;
    lessonDoneText.textContent = identifiedTools.size === tools.length ? 'Finish tool check' : 'Find the next instrument';
  }

  function answerElevationQuestion(selectedButton, choice) {
    if (answerRevealed) return;
    if (choice !== 'The angle from the horizontal eye-level line up to the line of sight') {
      quizFeedback.textContent = 'Not quite. Look at the small arc where the horizontal guide meets the upward sightline.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    answerRevealed = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = 'Correct. The angle of elevation is measured upward from the observer’s horizontal line to the line of sight.';
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function answerObservationPoint(selectedButton, choice) {
    if (answerRevealed) return;
    if (!choice.startsWith('B —')) {
      quizFeedback.textContent = 'Not quite. The best point has level ground and an unobstructed view of both the top and the base.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    answerRevealed = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = 'Correct — point B is level, clear of obstacles, and suitable for measuring a horizontal baseline.';
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function answerDistanceQuestion(selectedButton, choice) {
    if (answerRevealed) return;
    if (!choice.startsWith('A —')) {
      quizFeedback.textContent = 'Not quite. d is measured along the level ground, not along the sightline or up the building.';
      quizFeedback.hidden = false;
      quizFeedback.classList.remove('is-correct');
      return;
    }

    answerRevealed = true;
    quizOptions.querySelectorAll('button').forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add('is-correct');
    quizFeedback.textContent = 'Correct. d is the horizontal ground distance from point B to the building’s base.';
    quizFeedback.hidden = false;
    quizFeedback.classList.add('is-correct');
    lessonDone.hidden = false;
  }

  function closeLesson() {
    lessonCard.hidden = true;
    if (currentPhase === 3 && !phaseThreeComplete) {
      objectiveText.textContent = 'Filament principle lesson';
      nextPhaseButton.textContent = 'Continue filament lesson →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 4 && !phaseFourComplete) {
      objectiveText.textContent = 'Small tree measurement';
      nextPhaseButton.textContent = 'Continue tree measurement →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 5 && !phaseFiveComplete) {
      objectiveText.textContent = 'Angle of elevation lesson';
      nextPhaseButton.textContent = 'Continue angle lesson →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 6 && !phaseSixComplete) {
      objectiveText.textContent = 'Basic measurement challenge';
      nextPhaseButton.textContent = 'Continue measurement challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 7 && !phaseSevenComplete) {
      objectiveText.textContent = 'Streetlight measurement';
      nextPhaseButton.textContent = 'Continue streetlight measurement →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 8 && !phaseEightComplete) {
      objectiveText.textContent = 'Small building measurement';
      nextPhaseButton.textContent = 'Continue building measurement →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 9 && !phaseNineComplete) {
      objectiveText.textContent = 'Choose a clear observation point';
      nextPhaseButton.textContent = 'Continue observation point check →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 10 && !phaseTenComplete) {
      objectiveText.textContent = 'Identify the horizontal distance';
      nextPhaseButton.textContent = 'Continue distance lesson →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 11 && !phaseElevenComplete) {
      objectiveText.textContent = 'Calculate the building height';
      nextPhaseButton.textContent = 'Continue height calculation →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 12 && !phaseTwelveComplete) {
      objectiveText.textContent = 'Complete the measurement puzzle';
      nextPhaseButton.textContent = 'Continue measurement puzzle →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 13 && !phaseThirteenComplete) {
      objectiveText.textContent = 'Measure a tall tree';
      nextPhaseButton.textContent = 'Continue tall tree survey →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 14 && !phaseFourteenComplete) {
      objectiveText.textContent = 'Measure the tower';
      nextPhaseButton.textContent = 'Continue tower measurement →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 15 && !phaseFifteenComplete) {
      objectiveText.textContent = 'Solve the angle-based puzzles';
      nextPhaseButton.textContent = 'Continue angle puzzles →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 16 && !phaseSixteenComplete) {
      objectiveText.textContent = 'Correct the measurement mistakes';
      nextPhaseButton.textContent = 'Continue error check →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 17 && !phaseSeventeenComplete) {
      objectiveText.textContent = timedChallengeExpired
        ? `Challenge expired · ${timedChallengeStep}/${timedChallengeScenarios.length} complete`
        : `Timed challenge · ${timedChallengeRemaining}s remaining`;
      nextPhaseButton.textContent = timedChallengeExpired ? 'Restart timed challenge →' : 'Resume timed challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 18 && !phaseEighteenComplete) {
      objectiveText.textContent = 'Measure and compare the ridge targets';
      nextPhaseButton.textContent = 'Continue multi-object puzzle →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 19 && !phaseNineteenComplete) {
      objectiveText.textContent = 'Complete the advanced tower survey';
      nextPhaseButton.textContent = 'Continue advanced challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 19 && phaseNineteenComplete) {
      objectiveText.textContent = 'Advanced survey complete · observatory verified';
      nextPhaseButton.textContent = 'Measure a large building →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 20 && !phaseTwentyComplete) {
      objectiveText.textContent = 'Measure the large building';
      nextPhaseButton.textContent = 'Continue large building survey →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 20 && phaseTwentyComplete) {
      objectiveText.textContent = `Large building measured · ${heightValue.textContent}`;
      nextPhaseButton.textContent = 'Measure a tall monument →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 21 && !phaseTwentyOneComplete) {
      objectiveText.textContent = 'Measure the tall monument';
      nextPhaseButton.textContent = 'Continue monument survey →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 21 && phaseTwentyOneComplete) {
      objectiveText.textContent = `Tall monument measured · ${heightValue.textContent}`;
      nextPhaseButton.textContent = 'Solve a difficult height calculation →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 22 && !phaseTwentyTwoComplete) {
      objectiveText.textContent = 'Solve the monument height calculation';
      nextPhaseButton.textContent = 'Continue difficult calculation →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 22 && phaseTwentyTwoComplete) {
      objectiveText.textContent = `Difficult calculation solved · ${heightValue.textContent}`;
      nextPhaseButton.textContent = 'Begin the hidden measurement challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 23 && !phaseTwentyThreeComplete) {
      objectiveText.textContent = 'Recover the hidden measurement clues';
      nextPhaseButton.textContent = 'Continue hidden challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 23 && phaseTwentyThreeComplete) {
      objectiveText.textContent = `Hidden measurement solved · ${heightValue.textContent}`;
      nextPhaseButton.textContent = 'Begin final physics examination →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 24 && !phaseTwentyFourComplete) {
      objectiveText.textContent = 'Complete the final physics examination';
      nextPhaseButton.textContent = 'Continue final physics exam →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 24 && phaseTwentyFourComplete) {
      objectiveText.textContent = `Final physics exam complete · ${finalExamScore}/${finalExamQuestions.length}`;
      progressText.textContent = 'PHASE 24 COMPLETE';
      nextPhaseButton.textContent = 'Challenge the Canopy Guardian →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 25 && !phaseTwentyFiveComplete) {
      objectiveText.textContent = 'Measure and verify the Canopy Guardian';
      nextPhaseButton.textContent = 'Continue final boss challenge →';
      nextPhaseButton.hidden = false;
    }
    if (currentPhase === 25 && phaseTwentyFiveComplete) {
      objectiveText.textContent = 'HYPSOMETER MASTER — all 25 phases complete';
      progressText.textContent = 'HYPSOMETER MASTER · 25/25';
      nextPhaseButton.hidden = true;
    }
  }

  function checkTreeMeasurement(event) {
    event.preventDefault();
    const enteredHeight = heightAnswer.valueAsNumber;
    if (heightAnswer.value.trim() === '' || !Number.isFinite(enteredHeight) || enteredHeight < 0 || enteredHeight > 50) {
      measurementFeedback.textContent = 'Enter a valid height in metres.';
      measurementFeedback.hidden = false;
      measurementFeedback.classList.remove('is-correct');
      heightAnswer.focus();
      return;
    }

    const verticalRise = activeMeasurement.distance * Math.tan(activeMeasurement.angle * Math.PI / 180);
    const expectedHeight = verticalRise + activeMeasurement.eyeHeight;
    const expectedAnswer = currentPhase === 22 && difficultCalculationStep === 0 ? verticalRise : expectedHeight;
    if (Math.abs(enteredHeight - expectedAnswer) > .15) {
      measurementFeedback.textContent = currentPhase === 22 && difficultCalculationStep === 0
        ? `Not quite. Find only the vertical rise with ${activeMeasurement.distance} × tan(${activeMeasurement.angle}°); save the eye height for the next step.`
        : `Not quite. Find the vertical rise with ${activeMeasurement.distance} × tan(${activeMeasurement.angle}°), then add the ${activeMeasurement.eyeHeight} m eye height.`;
      measurementFeedback.hidden = false;
      measurementFeedback.classList.remove('is-correct');
      return;
    }

    measurementCorrect = currentPhase === 4;
    challengeCorrect = currentPhase === 6;
    streetlightCorrect = currentPhase === 7;
    buildingCorrect = currentPhase === 8;
    calculationCorrect = currentPhase === 11;
    puzzleCalculationCorrect = currentPhase === 12;
    tallTreeCorrect = currentPhase === 13;
    towerCorrect = currentPhase === 14;
    timedChallengeCorrect = currentPhase === 17;
    multiObjectCorrect = currentPhase === 18;
    if (multiObjectCorrect) multiObjectResults[multiObjectStep] = enteredHeight;
    advancedHeightCorrect = currentPhase === 19 && advancedChallengeStep === 0;
    largeBuildingCorrect = currentPhase === 20;
    monumentCorrect = currentPhase === 21;
    hiddenMeasurementCorrect = currentPhase === 23;
    finalExamQuestionCorrect = currentPhase === 24 && finalExamStep === 2;
    if (finalExamQuestionCorrect) {
      finalExamScore += 1;
      progressText.textContent = `FINAL EXAM ${finalExamStep + 1}/${finalExamQuestions.length} · SCORE ${finalExamScore}`;
    }
    finalBossHeightCorrect = currentPhase === 25 && finalBossStep < finalBossReadings.length;
    if (finalBossHeightCorrect) {
      finalBossMeasurements[finalBossStep] = enteredHeight;
      finalBossScore = finalBossStep + 1;
      progressText.textContent = `FINAL BOSS ${finalBossScore}/3 · STATION ${finalBossReadings[finalBossStep].station}`;
    }
    difficultRiseCorrect = currentPhase === 22 && difficultCalculationStep === 0;
    difficultTotalCorrect = currentPhase === 22 && difficultCalculationStep === 1;
    if (difficultRiseCorrect) difficultRiseEntered = enteredHeight;
    heightResult.hidden = difficultRiseCorrect;
    const targetName = currentPhase === 7 ? 'streetlight' : currentPhase === 8 || currentPhase === 11 || currentPhase === 12 ? 'small building' : currentPhase === 13 ? 'tall tree' : currentPhase === 14 ? 'tower' : currentPhase === 17 ? timedChallengeScenarios[timedChallengeStep].target : currentPhase === 18 ? multiObjectScenarios[multiObjectStep].target : currentPhase === 19 ? 'observatory' : currentPhase === 20 ? 'large building' : currentPhase === 21 || currentPhase === 22 ? 'monument' : currentPhase === 23 ? 'hidden monument' : currentPhase === 24 ? finalExamQuestions[finalExamStep].target || 'exam target' : currentPhase === 25 ? 'Canopy Guardian' : 'small tree';
    if (difficultRiseCorrect) {
      measurementFeedback.textContent = `Correct. R = ${activeMeasurement.distance} × tan(${activeMeasurement.angle}°) ≈ ${verticalRise.toFixed(2)} m. Add the ${activeMeasurement.eyeHeight.toFixed(1)} m eye height in the next step.`;
    } else if (difficultTotalCorrect) {
      measurementFeedback.textContent = `Correct. H = R + h_eye ≈ ${verticalRise.toFixed(2)} + ${activeMeasurement.eyeHeight.toFixed(1)} = ${expectedHeight.toFixed(2)} m, or ${expectedHeight.toFixed(1)} m.`;
    } else if (currentPhase === 11 || currentPhase === 12 || currentPhase === 13 || currentPhase === 14 || currentPhase === 18 || currentPhase === 19 || currentPhase === 20 || currentPhase === 21 || currentPhase === 23 || currentPhase === 24 || currentPhase === 25) {
      measurementFeedback.textContent = `Correct. Rise = ${activeMeasurement.distance} × tan(${activeMeasurement.angle}°) ≈ ${verticalRise.toFixed(2)} m; add ${activeMeasurement.eyeHeight.toFixed(1)} m to get H ≈ ${expectedHeight.toFixed(2)} m, or ${expectedHeight.toFixed(1)} m.`;
    } else {
      measurementFeedback.textContent = `Correct — the ${targetName} is about ${expectedHeight.toFixed(1)} m tall.`;
    }
    measurementFeedback.hidden = false;
    measurementFeedback.classList.add('is-correct');
    measurementSubmit.hidden = true;
    lessonDone.hidden = false;
  }

  function continueLesson() {
    if (currentPhase === 1 && lessonSeen) {
      currentPhase = 2;
      phaseLabel.textContent = 'PHASE 02 / 25';
      lessonEyebrow.textContent = 'YOUR FIELD INSTRUMENT';
      lessonTitle.textContent = 'A filament hypsometer';
      lessonDescription.textContent = 'A hypsometer helps estimate the height of a tall object from the ground. Its sighting filament points toward the top, turning a hard-to-reach height into a measurement problem.';
      lessonSubhead.textContent = 'THE IDEA';
      lessonDetail.textContent = 'Measure the horizontal distance, sight the top to find its angle, then use trigonometry. No climbing required.';
      lessonFormula.hidden = false;
      formulaNote.hidden = false;
      principleDemo.hidden = true;
      lessonDoneText.textContent = 'Got it — explore';
      closeLesson();
      updateToolObjective();
      showToast('Phase 2: inspect the three field tools and choose each name.');
      return;
    }

    if (currentPhase === 3 && !phaseThreeComplete) {
      phaseThreeComplete = true;
      closeLesson();
      objectiveText.textContent = 'Filament principle understood';
      progressText.textContent = 'PHASE 03 COMPLETE';
      nextPhaseButton.textContent = 'Measure a small tree →';
      nextPhaseButton.hidden = false;
      showToast('You can now connect the sighting angle to the tree’s height.');
      return;
    }

    if (currentPhase === 4 && measurementCorrect && !phaseFourComplete) {
      phaseFourComplete = true;
      closeLesson();
      objectiveText.textContent = `Small tree measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 04 COMPLETE';
      nextPhaseButton.textContent = 'Understand the angle of elevation →';
      nextPhaseButton.hidden = false;
      showToast('Small tree measured. Your height calculation is complete.');
      return;
    }

    if (currentPhase === 5 && answerRevealed && !phaseFiveComplete) {
      phaseFiveComplete = true;
      closeLesson();
      objectiveText.textContent = 'Angle of elevation understood';
      progressText.textContent = 'PHASE 05 COMPLETE';
      nextPhaseButton.textContent = 'Complete basic measurement challenge →';
      nextPhaseButton.hidden = false;
      showToast('The angle of elevation is measured from the horizontal.');
      return;
    }

    if (currentPhase === 6 && challengeCorrect && !phaseSixComplete) {
      phaseSixComplete = true;
      closeLesson();
      objectiveText.textContent = `Basic measurement complete · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 06 COMPLETE';
      nextPhaseButton.textContent = 'Measure the streetlight →';
      nextPhaseButton.hidden = false;
      showToast('Basic measurement challenge complete.');
      return;
    }

    if (currentPhase === 7 && streetlightCorrect && !phaseSevenComplete) {
      phaseSevenComplete = true;
      closeLesson();
      objectiveText.textContent = `Streetlight measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 07 COMPLETE';
      nextPhaseButton.textContent = 'Measure a small building →';
      nextPhaseButton.hidden = false;
      showToast('Streetlight measured. Level 2 is underway.');
      return;
    }

    if (currentPhase === 8 && buildingCorrect && !phaseEightComplete) {
      phaseEightComplete = true;
      closeLesson();
      objectiveText.textContent = `Small building measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 08 COMPLETE';
      nextPhaseButton.textContent = 'Find the correct observation point →';
      nextPhaseButton.hidden = false;
      showToast('Small building measured. Your height calculation is complete.');
      return;
    }

    if (currentPhase === 9 && answerRevealed && !phaseNineComplete) {
      phaseNineComplete = true;
      closeLesson();
      objectiveText.textContent = 'Correct observation point: B';
      progressText.textContent = 'PHASE 09 COMPLETE';
      nextPhaseButton.textContent = 'Identify the horizontal distance →';
      nextPhaseButton.hidden = false;
      showToast('Point B is the safe, level survey position.');
      return;
    }

    if (currentPhase === 10 && answerRevealed && !phaseTenComplete) {
      phaseTenComplete = true;
      closeLesson();
      objectiveText.textContent = 'Horizontal distance identified · d = 15.0 m';
      progressText.textContent = 'PHASE 10 COMPLETE';
      nextPhaseButton.textContent = 'Calculate the building height →';
      nextPhaseButton.hidden = false;
      showToast('d is the horizontal distance from point B to the building base.');
      return;
    }

    if (currentPhase === 11 && calculationCorrect && !phaseElevenComplete) {
      phaseElevenComplete = true;
      closeLesson();
      objectiveText.textContent = `Building height calculated · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 11 COMPLETE';
      nextPhaseButton.textContent = 'Complete the measurement puzzle →';
      nextPhaseButton.hidden = false;
      showToast('The building height is calculated using the given measurements.');
      return;
    }

    if (currentPhase === 12 && puzzleFormulaChosen && puzzleCalculationCorrect && !phaseTwelveComplete) {
      phaseTwelveComplete = true;
      closeLesson();
      objectiveText.textContent = `Measurement puzzle solved · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 12 COMPLETE';
      nextPhaseButton.textContent = 'Begin Level 3 challenge →';
      nextPhaseButton.hidden = false;
      showToast('Measurement puzzle solved — formula, baseline, angle, and eye height all connect.');
      return;
    }

    if (currentPhase === 13 && tallTreeCorrect && !phaseThirteenComplete) {
      phaseThirteenComplete = true;
      closeLesson();
      objectiveText.textContent = `Tall tree measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 13 COMPLETE';
      nextPhaseButton.textContent = 'Measure a tower →';
      nextPhaseButton.hidden = false;
      showToast('Tall tree measured. Your Level 3 physics challenge is complete.');
      return;
    }

    if (currentPhase === 14 && towerCorrect && !phaseFourteenComplete) {
      phaseFourteenComplete = true;
      closeLesson();
      objectiveText.textContent = `Tower measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 14 COMPLETE';
      nextPhaseButton.textContent = 'Solve angle-based puzzles →';
      nextPhaseButton.hidden = false;
      showToast('Tower measured. The height estimate combines distance, angle, and eye height.');
      return;
    }

    if (currentPhase === 15 && anglePuzzleAnswered && !phaseFifteenComplete) {
      if (anglePuzzleStep < anglePuzzleScenarios.length - 1) {
        anglePuzzleStep += 1;
        anglePuzzleAnswered = false;
        showAnglePuzzleStep();
        return;
      }

      phaseFifteenComplete = true;
      closeLesson();
      nextPhaseButton.hidden = true;
      objectiveText.textContent = 'Angle puzzles solved · 32° and 28°';
      progressText.textContent = 'PHASE 15 COMPLETE';
      nextPhaseButton.textContent = 'Correct measurement mistakes →';
      nextPhaseButton.hidden = false;
      showToast('Both angles solved using inverse tangent and the height above eye level.');
      return;
    }

    if (currentPhase === 16 && mistakePuzzleAnswered && !phaseSixteenComplete) {
      if (mistakePuzzleStep < measurementMistakes.length - 1) {
        mistakePuzzleStep += 1;
        mistakePuzzleAnswered = false;
        showMeasurementMistake();
        return;
      }

      phaseSixteenComplete = true;
      closeLesson();
      objectiveText.textContent = 'Measurement mistakes corrected';
      progressText.textContent = 'PHASE 16 COMPLETE';
      nextPhaseButton.textContent = 'Start timed physics challenge →';
      nextPhaseButton.hidden = false;
      showToast('Field errors corrected: use the horizontal distance, add eye height, and measure from the horizontal.');
      return;
    }

    if (currentPhase === 17 && timedChallengeExpired) {
      beginTimedPhysicsChallenge();
      return;
    }

    if (currentPhase === 17 && timedChallengeCorrect && !phaseSeventeenComplete) {
      if (timedChallengeStep < timedChallengeScenarios.length - 1) {
        timedChallengeStep += 1;
        timedChallengeCorrect = false;
        heightAnswer.value = '';
        showTimedChallengeStep();
        return;
      }

      phaseSeventeenComplete = true;
      stopTimedChallengeTimer();
      timedChallengeTimer.hidden = true;
      closeLesson();
      objectiveText.textContent = 'Timed physics challenge complete';
      progressText.textContent = 'PHASE 17 COMPLETE';
      nextPhaseButton.textContent = 'Solve the multi-object puzzle →';
      nextPhaseButton.hidden = false;
      showToast('All three height surveys completed before the clock ran out.');
      return;
    }

    if (currentPhase === 18 && multiObjectCorrect && !phaseEighteenComplete) {
      if (multiObjectStep < multiObjectScenarios.length - 1) {
        multiObjectStep += 1;
        multiObjectCorrect = false;
        heightAnswer.value = '';
        showMultiObjectMeasurement();
        return;
      }

      multiObjectStep = multiObjectScenarios.length;
      multiObjectCorrect = false;
      multiObjectComparisonCorrect = false;
      showMultiObjectComparison();
      return;
    }

    if (currentPhase === 18 && multiObjectComparisonCorrect && !phaseEighteenComplete) {
      const tallestIndex = multiObjectResults.indexOf(Math.max(...multiObjectResults));
      const tallestTarget = multiObjectScenarios[tallestIndex].target;
      phaseEighteenComplete = true;
      closeLesson();
      objectiveText.textContent = `Multi-object puzzle solved · ${tallestTarget} tallest`;
      progressText.textContent = 'PHASE 18 COMPLETE';
      nextPhaseButton.textContent = 'Begin advanced challenge →';
      nextPhaseButton.hidden = false;
      showToast(`All three heights compared. The ${tallestTarget} is the tallest survey target.`);
      return;
    }

    if (currentPhase === 19 && advancedHeightCorrect && !phaseNineteenComplete) {
      if (advancedChallengeStep === 0) {
        advancedChallengeStep = 1;
        heightAnswer.value = '';
        showAdvancedAngleStep();
        return;
      }

      if (advancedAngleCorrect) {
        phaseNineteenComplete = true;
        closeLesson();
        objectiveText.textContent = 'Advanced survey complete · observatory verified';
        progressText.textContent = 'PHASE 19 COMPLETE';
        nextPhaseButton.textContent = 'Measure a large building →';
        nextPhaseButton.hidden = false;
        showToast('Two survey stations agree: the observatory is about 34.4 m tall.');
      }
      return;
    }

    if (currentPhase === 20 && largeBuildingCorrect && !phaseTwentyComplete) {
      phaseTwentyComplete = true;
      closeLesson();
      objectiveText.textContent = `Large building measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 20 COMPLETE';
      nextPhaseButton.textContent = 'Measure a tall monument →';
      nextPhaseButton.hidden = false;
      showToast(`Large building measured at about ${heightValue.textContent}.`);
      return;
    }

    if (currentPhase === 21 && monumentCorrect && !phaseTwentyOneComplete) {
      phaseTwentyOneComplete = true;
      closeLesson();
      objectiveText.textContent = `Tall monument measured · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 21 COMPLETE';
      nextPhaseButton.textContent = 'Solve a difficult height calculation →';
      nextPhaseButton.hidden = false;
      showToast(`Tall monument measured at about ${heightValue.textContent}.`);
      return;
    }

    if (currentPhase === 22 && (difficultRiseCorrect || difficultTotalCorrect) && !phaseTwentyTwoComplete) {
      if (difficultCalculationStep === 0) {
        difficultCalculationStep = 1;
        difficultRiseCorrect = false;
        heightAnswer.value = '';
        showDifficultTotalStep();
        return;
      }

      if (difficultTotalCorrect) {
        phaseTwentyTwoComplete = true;
        closeLesson();
        objectiveText.textContent = `Difficult calculation solved · ${heightValue.textContent}`;
        progressText.textContent = 'PHASE 22 COMPLETE';
        nextPhaseButton.textContent = 'Begin the hidden measurement challenge →';
        nextPhaseButton.hidden = false;
        showToast(`The monument’s total height is about ${heightValue.textContent}.`);
      }
      return;
    }

    if (currentPhase === 23 && hiddenClueCorrect && !phaseTwentyThreeComplete) {
      if (hiddenChallengeStep < hiddenMeasurementClues.length - 1) {
        hiddenChallengeStep += 1;
        hiddenClueCorrect = false;
        showHiddenMeasurementClue();
        return;
      }

      hiddenChallengeStep = hiddenMeasurementClues.length;
      hiddenClueCorrect = false;
      heightAnswer.value = '';
      showHiddenMeasurementForm();
      return;
    }

    if (currentPhase === 23 && hiddenMeasurementCorrect && !phaseTwentyThreeComplete) {
      phaseTwentyThreeComplete = true;
      closeLesson();
      objectiveText.textContent = `Hidden measurement solved · ${heightValue.textContent}`;
      progressText.textContent = 'PHASE 23 COMPLETE';
      showToast(`Hidden monument measured at about ${heightValue.textContent}.`);
      return;
    }

    if (currentPhase === 24 && finalExamQuestionCorrect && !phaseTwentyFourComplete) {
      if (finalExamStep < finalExamQuestions.length - 1) {
        finalExamStep += 1;
        finalExamQuestionCorrect = false;
        heightAnswer.value = '';
        showFinalExamQuestion();
        return;
      }

      phaseTwentyFourComplete = true;
      closeLesson();
      objectiveText.textContent = `Final physics exam complete · ${finalExamScore}/${finalExamQuestions.length}`;
      progressText.textContent = 'PHASE 24 COMPLETE';
      showToast(`Final physics examination passed with a score of ${finalExamScore}/${finalExamQuestions.length}.`);
      return;
    }

    if (currentPhase === 25 && finalBossHeightCorrect && !phaseTwentyFiveComplete) {
      if (finalBossStep < finalBossReadings.length - 1) {
        finalBossStep += 1;
        finalBossHeightCorrect = false;
        heightAnswer.value = '';
        showFinalBossStation();
        return;
      }

      finalBossStep = finalBossReadings.length;
      finalBossHeightCorrect = false;
      showFinalBossVerification();
      return;
    }

    if (currentPhase === 25 && finalBossVerificationCorrect && !phaseTwentyFiveComplete) {
      phaseTwentyFiveComplete = true;
      closeLesson();
      objectiveText.textContent = 'HYPSOMETER MASTER — all 25 phases complete';
      progressText.textContent = 'HYPSOMETER MASTER · 25/25';
      showToast('Final boss challenge complete. You are a Hypsometer Master!');
      return;
    }

    if (currentPhase !== 2 || !answerRevealed) return;
    closeLesson();
    if (identifiedTools.size === tools.length) {
      phaseTwoComplete = true;
      objectiveText.textContent = 'Phase 2 complete — continue when ready';
      progressText.textContent = 'PHASE 02 COMPLETE';
      nextPhaseButton.hidden = false;
      showToast('Field tools identified. Ready for the next lesson.');
      return;
    }
    updateToolObjective();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
  }

  function update(time) {
    const elapsed = Math.min((time - frameTime) / 1000 || 0, .04);
    frameTime = time;
    const left = keysDown.has('ArrowLeft') || keysDown.has('a');
    const right = keysDown.has('ArrowRight') || keysDown.has('d');
    const direction = Number(right) - Number(left);
    player.moving = started && direction !== 0 && lessonCard.hidden;

    if (player.moving) {
      player.direction = direction;
      player.x = Math.max(50, Math.min(950, player.x + direction * 190 * elapsed));
      player.walkTime += elapsed;
    }

    const nearbyTool = getNearbyTool();
    interactionHint.hidden = !nearbyTool || !lessonCard.hidden;
    interactionText.textContent = currentPhase === 1 ? 'Inspect the instrument' : 'Identify this field tool';
    mobileInteract.setAttribute('aria-label', currentPhase === 1 ? 'Inspect instrument' : 'Identify field tool');
    mobileInteract.hidden = currentPhase >= 3;
    drawScene(player.walkTime);
    requestAnimationFrame(update);
  }

  startButton.addEventListener('click', () => {
    started = true;
    introCard.classList.add('is-hidden');
    window.setTimeout(() => { introCard.hidden = true; }, 260);
    objective.hidden = false;
    mobileControls.hidden = false;
    progressText.textContent = 'FIND THE FIELD INSTRUMENT';
    showToast('Use ← → or A / D to walk. Press E to inspect.');
  });

  lessonClose.addEventListener('click', closeLesson);
  lessonDone.addEventListener('click', continueLesson);
  mobileInteract.addEventListener('click', openLesson);
  nextPhaseButton.addEventListener('click', () => {
    if (currentPhase === 3 && phaseThreeComplete) {
      beginTreeMeasurement();
      return;
    }
    if (currentPhase === 4 && phaseFourComplete) {
      beginElevationLesson();
      return;
    }
    if (currentPhase === 5 && phaseFiveComplete) {
      beginBasicMeasurementChallenge();
      return;
    }
    if (currentPhase === 5) {
      beginElevationLesson();
      return;
    }
    if (currentPhase === 6) {
      if (phaseSixComplete) {
        beginStreetlightChallenge();
        return;
      }
      beginBasicMeasurementChallenge();
      return;
    }
    if (currentPhase === 7 && phaseSevenComplete) {
      beginBuildingChallenge();
      return;
    }
    if (currentPhase === 7) {
      beginStreetlightChallenge();
      return;
    }
    if (currentPhase === 8 && phaseEightComplete) {
      beginObservationPointChallenge();
      return;
    }
    if (currentPhase === 8) {
      beginBuildingChallenge();
      return;
    }
    if (currentPhase === 9 && phaseNineComplete) {
      beginDistanceLesson();
      return;
    }
    if (currentPhase === 9) {
      beginObservationPointChallenge();
      return;
    }
    if (currentPhase === 10 && phaseTenComplete) {
      beginHeightCalculation();
      return;
    }
    if (currentPhase === 10) {
      beginDistanceLesson();
      return;
    }
    if (currentPhase === 11) {
      if (phaseElevenComplete) {
        beginMeasurementPuzzle();
      } else {
        beginHeightCalculation();
      }
      return;
    }
    if (currentPhase === 12) {
      if (phaseTwelveComplete) {
        beginTallTreeChallenge();
      } else {
        beginMeasurementPuzzle();
      }
      return;
    }
    if (currentPhase === 13) {
      if (phaseThirteenComplete) {
        beginTowerChallenge();
      } else {
        beginTallTreeChallenge();
      }
      return;
    }
    if (currentPhase === 14) {
      if (phaseFourteenComplete) {
        beginAnglePuzzle();
      } else {
        beginTowerChallenge();
      }
      return;
    }
    if (currentPhase === 15) {
      if (phaseFifteenComplete) {
        beginMeasurementMistakes();
      } else {
        beginAnglePuzzle();
      }
      return;
    }
    if (currentPhase === 16) {
      if (phaseSixteenComplete) {
        beginTimedPhysicsChallenge();
      } else {
        beginMeasurementMistakes();
      }
      return;
    }
    if (currentPhase === 17) {
      if (phaseSeventeenComplete) {
        beginMultiObjectPuzzle();
      } else {
        beginTimedPhysicsChallenge();
      }
      return;
    }
    if (currentPhase === 18) {
      if (phaseEighteenComplete) {
        beginAdvancedChallenge();
      } else {
        beginMultiObjectPuzzle();
      }
      return;
    }
    if (currentPhase === 19) {
      if (phaseNineteenComplete) {
        beginLargeBuildingChallenge();
      } else {
        beginAdvancedChallenge();
      }
      return;
    }
    if (currentPhase === 20) {
      if (phaseTwentyComplete) {
        beginTallMonumentChallenge();
      } else {
        beginLargeBuildingChallenge();
      }
      return;
    }
    if (currentPhase === 21) {
      if (phaseTwentyOneComplete) {
        beginDifficultCalculationChallenge();
      } else {
        beginTallMonumentChallenge();
      }
      return;
    }
    if (currentPhase === 22) {
      if (phaseTwentyTwoComplete) {
        beginHiddenMeasurementChallenge();
      } else {
        beginDifficultCalculationChallenge();
      }
      return;
    }
    if (currentPhase === 23) {
      if (phaseTwentyThreeComplete) {
        beginFinalPhysicsExam();
      } else {
        beginHiddenMeasurementChallenge();
      }
      return;
    }
    if (currentPhase === 24) {
      if (phaseTwentyFourComplete) {
        beginFinalBossChallenge();
      } else {
        beginFinalPhysicsExam();
      }
      return;
    }
    if (currentPhase === 25) {
      beginFinalBossChallenge();
      return;
    }
    if (currentPhase === 4) {
      beginTreeMeasurement();
      return;
    }
    beginPrincipleLesson();
  });
  distanceSlider.addEventListener('input', updatePrincipleDemo);
  angleSlider.addEventListener('input', updatePrincipleDemo);
  measurementForm.addEventListener('submit', checkTreeMeasurement);
  measurementHintButton.addEventListener('click', () => {
    measurementHint.hidden = !measurementHint.hidden;
    measurementHintButton.textContent = measurementHint.hidden ? 'Show a hint' : 'Hide hint';
  });

  helpButton.addEventListener('click', () => {
    showToast('Walk with ← → or A / D. Stand beside the instrument and press E.');
  });

  document.querySelectorAll('[data-move]').forEach((button) => {
    const key = button.dataset.move === '-1' ? 'ArrowLeft' : 'ArrowRight';
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      keysDown.add(key);
    });
    const release = () => keysDown.delete(key);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (['ArrowLeft', 'ArrowRight', ' '].includes(key)) event.preventDefault();
    if (key === 'Escape' && !lessonCard.hidden) {
      closeLesson();
      return;
    }
    if ((key === 'e' || key === 'Enter') && started && lessonCard.hidden) {
      openLesson();
      return;
    }
    if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(key) && started) keysDown.add(key);
  });

  window.addEventListener('keyup', (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keysDown.delete(key);
  });
  window.addEventListener('blur', () => keysDown.clear());
  window.addEventListener('resize', resizeCanvas);
  if ('ResizeObserver' in window) new ResizeObserver(resizeCanvas).observe(stage);

  resizeCanvas();
  requestAnimationFrame(update);
})();