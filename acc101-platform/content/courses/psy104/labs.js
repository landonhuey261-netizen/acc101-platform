// psy104 — Scenario labs.
module.exports = [
  {
    "id": "neuron-signal-steps-lab",
    "title": "Neuron Signal Steps Lab",
    "introHtml": "<p>A fictional neuron receives signals from neighboring cells and sends a message along its axon. Use the steps of neural communication to answer each item.</p>",
    "taskHtml": "<p>For each row, choose the option number that best fits the step or part described. Enter only the number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "neuron-signal-steps-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Which part first receives most incoming signals? 1) Axon terminal 2) Dendrites 3) Myelin sheath 4) Synaptic gap\",\n\"CALL - What happens when stimulation reaches threshold? 1) A partial impulse travels 2) The neuron stops signaling 3) An action potential begins 4) The synapse closes permanently\",\n\"CALL - Which event occurs at the axon terminal? 1) Neurotransmitter release 2) DNA copying 3) Hormone production 4) Sensory detection\",\n\"CALL - Where do neurotransmitters travel after release? 1) Into the nucleus 2) Across the synaptic gap 3) Into the bloodstream 4) Through the myelin\",\n\"CALL - What best describes an action potential? 1) Graded and variable 2) Chemical only 3) All-or-none 4) Always slower than synapses\",\n\"CALL - Which process helps end a chemical signal? 1) Reuptake 2) Mitosis 3) Digestion 4) Transcription\",\n\"CALL - Which structure speeds conduction on some axons? 1) Dendrite 2) Myelin sheath 3) Receptor 4) Cell nucleus\",\n\"CALL - Order check: which step comes first? 1) Transmitter binds receptor 2) Signal reaches terminal 3) Dendrites receive input 4) Reuptake clears transmitter\",\n\"CALL - Order check: which step comes last? 1) Threshold reached 2) Action potential travels 3) Transmitter released 4) Transmitter cleared from gap\",\n\"CALL - Which cell type supports and protects neurons? 1) Glial cell 2) Red blood cell 3) Muscle fiber 4) Epithelial cell\",\n",
    "rows": [
      {
        "label": "CALL - Which part first receives most incoming signals? 1) Axon terminal 2) Dendrites 3) Myelin sheath 4) Synaptic gap",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_0",
            "expected": 2,
            "hint": "Receiving branches collect incoming signals."
          }
        ]
      },
      {
        "label": "CALL - What happens when stimulation reaches threshold? 1) A partial impulse travels 2) The neuron stops signaling 3) An action potential begins 4) The synapse closes permanently",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_1",
            "expected": 3,
            "hint": "Threshold triggers a full impulse."
          }
        ]
      },
      {
        "label": "CALL - Which event occurs at the axon terminal? 1) Neurotransmitter release 2) DNA copying 3) Hormone production 4) Sensory detection",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_2",
            "expected": 1,
            "hint": "Terminals release chemical messengers."
          }
        ]
      },
      {
        "label": "CALL - Where do neurotransmitters travel after release? 1) Into the nucleus 2) Across the synaptic gap 3) Into the bloodstream 4) Through the myelin",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_3",
            "expected": 2,
            "hint": "Messengers cross the tiny gap."
          }
        ]
      },
      {
        "label": "CALL - What best describes an action potential? 1) Graded and variable 2) Chemical only 3) All-or-none 4) Always slower than synapses",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_4",
            "expected": 3,
            "hint": "Impulses fire fully or not at all."
          }
        ]
      },
      {
        "label": "CALL - Which process helps end a chemical signal? 1) Reuptake 2) Mitosis 3) Digestion 4) Transcription",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_5",
            "expected": 1,
            "hint": "Reabsorbing messengers clears the gap."
          }
        ]
      },
      {
        "label": "CALL - Which structure speeds conduction on some axons? 1) Dendrite 2) Myelin sheath 3) Receptor 4) Cell nucleus",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_6",
            "expected": 2,
            "hint": "Insulation speeds conduction."
          }
        ]
      },
      {
        "label": "CALL - Order check: which step comes first? 1) Transmitter binds receptor 2) Signal reaches terminal 3) Dendrites receive input 4) Reuptake clears transmitter",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_7",
            "expected": 3,
            "hint": "Input arrives before the impulse travels."
          }
        ]
      },
      {
        "label": "CALL - Order check: which step comes last? 1) Threshold reached 2) Action potential travels 3) Transmitter released 4) Transmitter cleared from gap",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_8",
            "expected": 4,
            "hint": "Clearing ends the sequence."
          }
        ]
      },
      {
        "label": "CALL - Which cell type supports and protects neurons? 1) Glial cell 2) Red blood cell 3) Muscle fiber 4) Epithelial cell",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "neuron-signal-steps-lab_9",
            "expected": 1,
            "hint": "Support cells maintain neurons."
          }
        ]
      }
    ]
  },
  {
    "id": "sleep-cycle-computed-lab",
    "title": "Sleep-Cycle Computed Lab",
    "introHtml": "<p>A fictional learner records sleep in 90-minute cycles across several nights. Use the numbers in each row to compute the answer.</p>",
    "taskHtml": "<p>For each row, calculate the value from the numbers given. Enter only the number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "sleep-cycle-computed-lab.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - One cycle lasts 90 minutes. How many minutes are in 6 cycles? Enter the value.\",\n\"COMPUTED - A sleeper completes 450 minutes of sleep. How many 90-minute cycles is that? Enter the value.\",\n\"COMPUTED - Five cycles of 90 minutes equal how many minutes of sleep? Enter the value.\",\n\"COMPUTED - REM sleep is about 20 percent of 400 minutes. How many minutes is that? Enter the value.\",\n\"COMPUTED - Total time in bed is 480 minutes with 30 minutes awake. Net sleep is how many minutes? Enter the value.\",\n\"COMPUTED - Four cycles of 90 minutes plus 30 minutes to fall asleep equals how many minutes in bed? Enter the value.\",\n\"COMPUTED - Seven cycles of 90 minutes equal how many minutes? Enter the value.\",\n\"COMPUTED - A sleep total of 540 minutes equals how many hours? Enter the value.\",\n\"COMPUTED - Sleep from 10:30 p.m. to 6:00 a.m. is 450 minutes. How many 90-minute cycles is that? Enter the value.\",\n\"COMPUTED - REM periods total 90 minutes within 450 minutes of sleep. What percent is REM? Enter the value.\",\n",
    "rows": [
      {
        "label": "COMPUTED - One cycle lasts 90 minutes. How many minutes are in 6 cycles? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_0",
            "expected": 540,
            "hint": "Multiply 6 by 90."
          }
        ]
      },
      {
        "label": "COMPUTED - A sleeper completes 450 minutes of sleep. How many 90-minute cycles is that? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_1",
            "expected": 5,
            "hint": "Divide 450 by 90."
          }
        ]
      },
      {
        "label": "COMPUTED - Five cycles of 90 minutes equal how many minutes of sleep? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_2",
            "expected": 450,
            "hint": "Multiply 5 by 90."
          }
        ]
      },
      {
        "label": "COMPUTED - REM sleep is about 20 percent of 400 minutes. How many minutes is that? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_3",
            "expected": 80,
            "hint": "Take 20 percent of 400."
          }
        ]
      },
      {
        "label": "COMPUTED - Total time in bed is 480 minutes with 30 minutes awake. Net sleep is how many minutes? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_4",
            "expected": 450,
            "hint": "Subtract 30 from 480."
          }
        ]
      },
      {
        "label": "COMPUTED - Four cycles of 90 minutes plus 30 minutes to fall asleep equals how many minutes in bed? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_5",
            "expected": 390,
            "hint": "Four cycles are 360 minutes, plus 30."
          }
        ]
      },
      {
        "label": "COMPUTED - Seven cycles of 90 minutes equal how many minutes? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_6",
            "expected": 630,
            "hint": "Multiply 7 by 90."
          }
        ]
      },
      {
        "label": "COMPUTED - A sleep total of 540 minutes equals how many hours? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_7",
            "expected": 9,
            "hint": "Divide 540 by 60."
          }
        ]
      },
      {
        "label": "COMPUTED - Sleep from 10:30 p.m. to 6:00 a.m. is 450 minutes. How many 90-minute cycles is that? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_8",
            "expected": 5,
            "hint": "Divide 450 by 90."
          }
        ]
      },
      {
        "label": "COMPUTED - REM periods total 90 minutes within 450 minutes of sleep. What percent is REM? Enter the value.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "sleep-cycle-computed-lab_9",
            "expected": 20,
            "hint": "Divide 90 by 450, then multiply by 100."
          }
        ]
      }
    ]
  },
  {
    "id": "brain-structure-matching-lab",
    "title": "Brain-Structure Matching Lab",
    "introHtml": "<p>A fictional diagram labels brain structures and their broad functions. Match each function to the structure most associated with it.</p>",
    "taskHtml": "<p>For each row, choose the option number of the structure that best matches the function. Enter only the number.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "brain-structure-matching-lab.csv",
    "csv": "Decision point,Your answer\n\"CALL - Which structure is most involved in forming new long-term memories? 1) Amygdala 2) Hippocampus 3) Medulla 4) Cerebellum\",\n\"CALL - Which structure coordinates balance and smooth movement? 1) Cerebellum 2) Thalamus 3) Frontal lobe 4) Hypothalamus\",\n\"CALL - Which structure helps control breathing and heart rate? 1) Hippocampus 2) Occipital lobe 3) Medulla 4) Corpus callosum\",\n\"CALL - Which lobe processes visual information? 1) Frontal lobe 2) Temporal lobe 3) Parietal lobe 4) Occipital lobe\",\n\"CALL - Which structure regulates hunger, thirst, and temperature? 1) Hypothalamus 2) Cerebellum 3) Amygdala 4) Medulla\",\n\"CALL - Which structure is strongly involved in emotion and threat learning? 1) Thalamus 2) Amygdala 3) Hippocampus 4) Pons\",\n\"CALL - Which structure relays sensory information to the cortex? 1) Corpus callosum 2) Cerebellum 3) Thalamus 4) Frontal lobe\",\n\"CALL - Which structure connects the two cerebral hemispheres? 1) Corpus callosum 2) Medulla 3) Hypothalamus 4) Retina\",\n\"CALL - Which lobe is most involved in planning and decision making? 1) Occipital lobe 2) Parietal lobe 3) Temporal lobe 4) Frontal lobe\",\n\"CALL - Which lobe is most involved in hearing and language comprehension? 1) Temporal lobe 2) Frontal lobe 3) Occipital lobe 4) Cerebellum\",\n",
    "rows": [
      {
        "label": "CALL - Which structure is most involved in forming new long-term memories? 1) Amygdala 2) Hippocampus 3) Medulla 4) Cerebellum",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_0",
            "expected": 2,
            "hint": "This limbic structure supports new memories."
          }
        ]
      },
      {
        "label": "CALL - Which structure coordinates balance and smooth movement? 1) Cerebellum 2) Thalamus 3) Frontal lobe 4) Hypothalamus",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_1",
            "expected": 1,
            "hint": "It fine-tunes movement and timing."
          }
        ]
      },
      {
        "label": "CALL - Which structure helps control breathing and heart rate? 1) Hippocampus 2) Occipital lobe 3) Medulla 4) Corpus callosum",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_2",
            "expected": 3,
            "hint": "This brainstem area regulates vital functions."
          }
        ]
      },
      {
        "label": "CALL - Which lobe processes visual information? 1) Frontal lobe 2) Temporal lobe 3) Parietal lobe 4) Occipital lobe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_3",
            "expected": 4,
            "hint": "Vision is processed at the back of the cortex."
          }
        ]
      },
      {
        "label": "CALL - Which structure regulates hunger, thirst, and temperature? 1) Hypothalamus 2) Cerebellum 3) Amygdala 4) Medulla",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_4",
            "expected": 1,
            "hint": "It coordinates body regulation and hormones."
          }
        ]
      },
      {
        "label": "CALL - Which structure is strongly involved in emotion and threat learning? 1) Thalamus 2) Amygdala 3) Hippocampus 4) Pons",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_5",
            "expected": 2,
            "hint": "It evaluates emotional significance."
          }
        ]
      },
      {
        "label": "CALL - Which structure relays sensory information to the cortex? 1) Corpus callosum 2) Cerebellum 3) Thalamus 4) Frontal lobe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_6",
            "expected": 3,
            "hint": "It acts as a sensory relay station."
          }
        ]
      },
      {
        "label": "CALL - Which structure connects the two cerebral hemispheres? 1) Corpus callosum 2) Medulla 3) Hypothalamus 4) Retina",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_7",
            "expected": 1,
            "hint": "This fiber bundle links the hemispheres."
          }
        ]
      },
      {
        "label": "CALL - Which lobe is most involved in planning and decision making? 1) Occipital lobe 2) Parietal lobe 3) Temporal lobe 4) Frontal lobe",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_8",
            "expected": 4,
            "hint": "Front areas support planning and control."
          }
        ]
      },
      {
        "label": "CALL - Which lobe is most involved in hearing and language comprehension? 1) Temporal lobe 2) Frontal lobe 3) Occipital lobe 4) Cerebellum",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "brain-structure-matching-lab_9",
            "expected": 1,
            "hint": "Side areas process sound and language."
          }
        ]
      }
    ]
  }
];
