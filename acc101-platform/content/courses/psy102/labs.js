// psy102 — Scenario labs.
module.exports = [
  {
    "id": "descriptive-computations",
    "title": "Descriptive Computations Lab",
    "introHtml": "<p>A fictional instructor is checking hand calculations for a small quiz data set. Compute each value exactly as specified.</p>",
    "taskHtml": "<p>Work each row by hand, showing sums and counts on paper. Enter the computed value; standard deviation rows state population or sample.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "descriptive-computations.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Scores: 4, 6, 8, 10. Enter the mean.\",\n\"COMPUTED - Scores: 3, 5, 9, 20, 22. Enter the median.\",\n\"COMPUTED - Scores: 2, 3, 3, 5, 7. Enter the mode.\",\n\"COMPUTED - Scores: 4, 9, 15, 22. Enter the range.\",\n\"COMPUTED - Scores: 5, 5, 10, 20. Enter the mean.\",\n\"COMPUTED - Scores: 2, 4, 6, 10. Enter the median.\",\n\"COMPUTED - Population scores: 2, 4, 4, 4, 5, 5, 7, 9. Enter the population standard deviation.\",\n\"COMPUTED - Sample scores: 3, 5, 7. Enter the sample standard deviation.\",\n\"COMPUTED - Population scores: 1, 3, 5, 7. Enter the population variance.\",\n\"COMPUTED - Group A has 10 students with mean 80. Group B has 30 students with mean 60. Enter the weighted mean.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Scores: 4, 6, 8, 10. Enter the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_0",
            "expected": 7,
            "hint": "Add the scores, then divide by four."
          }
        ]
      },
      {
        "label": "COMPUTED - Scores: 3, 5, 9, 20, 22. Enter the median.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_1",
            "expected": 9,
            "hint": "Order the scores and take the middle value."
          }
        ]
      },
      {
        "label": "COMPUTED - Scores: 2, 3, 3, 5, 7. Enter the mode.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_2",
            "expected": 3,
            "hint": "Find the most frequent score."
          }
        ]
      },
      {
        "label": "COMPUTED - Scores: 4, 9, 15, 22. Enter the range.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_3",
            "expected": 18,
            "hint": "Subtract the lowest score from the highest."
          }
        ]
      },
      {
        "label": "COMPUTED - Scores: 5, 5, 10, 20. Enter the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_4",
            "expected": 10,
            "hint": "Add the scores, then divide by four."
          }
        ]
      },
      {
        "label": "COMPUTED - Scores: 2, 4, 6, 10. Enter the median.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_5",
            "expected": 5.0,
            "hint": "Average the two middle scores."
          }
        ]
      },
      {
        "label": "COMPUTED - Population scores: 2, 4, 4, 4, 5, 5, 7, 9. Enter the population standard deviation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_6",
            "expected": 2.0,
            "hint": "The mean is 5; average the squared deviations, then take the square root."
          }
        ]
      },
      {
        "label": "COMPUTED - Sample scores: 3, 5, 7. Enter the sample standard deviation.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_7",
            "expected": 2.0,
            "hint": "Divide squared deviations by n minus 1, then take the square root."
          }
        ]
      },
      {
        "label": "COMPUTED - Population scores: 1, 3, 5, 7. Enter the population variance.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_8",
            "expected": 5,
            "hint": "Average the squared deviations from the mean of 4."
          }
        ]
      },
      {
        "label": "COMPUTED - Group A has 10 students with mean 80. Group B has 30 students with mean 60. Enter the weighted mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "descriptive-computations_9",
            "expected": 65.0,
            "hint": "Weight each group mean by its group size."
          }
        ]
      }
    ]
  },
  {
    "id": "z-scores-and-correlation",
    "title": "z-Scores and Correlation Lab",
    "introHtml": "<p>A fictional researcher is standardizing scores and checking paired data patterns. Compute each value from the numbers given.</p>",
    "taskHtml": "<p>Use z equals score minus mean, divided by standard deviation. Enter each computed value or code exactly as instructed.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "z-scores-and-correlation.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Mean 50, standard deviation 10, score 70. Enter the z-score.\",\n\"COMPUTED - Mean 50, standard deviation 10, score 35. Enter the z-score.\",\n\"COMPUTED - Mean 100, standard deviation 15, z-score -1. Enter the raw score.\",\n\"COMPUTED - A z-score of 0 in a normal distribution. Enter its percentile.\",\n\"COMPUTED - A z-score of 1 in a normal distribution. Enter its percentile rounded to the nearest whole number.\",\n\"COMPUTED - In a normal distribution, enter the approximate percent of scores within one standard deviation of the mean.\",\n\"COMPUTED - X: 1, 2, 3, 4. Y: 2, 4, 6, 8. Enter Pearson r.\",\n\"COMPUTED - X: 1, 2, 3, 4. Y: 8, 6, 4, 2. Enter Pearson r.\",\n\"COMPUTED - X: 1, 2, 3, 4, 5. Y: 5, 4, 3, 2, 1. Enter the direction code: 1 for positive, 2 for negative, 3 for near zero.\",\n\"COMPUTED - Pearson r equals 0.5. Enter the percent of shared variance.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Mean 50, standard deviation 10, score 70. Enter the z-score.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_0",
            "expected": 2.0,
            "hint": "Subtract the mean, then divide by the standard deviation."
          }
        ]
      },
      {
        "label": "COMPUTED - Mean 50, standard deviation 10, score 35. Enter the z-score.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_1",
            "expected": -1.5,
            "hint": "Scores below the mean give negative z-scores."
          }
        ]
      },
      {
        "label": "COMPUTED - Mean 100, standard deviation 15, z-score -1. Enter the raw score.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_2",
            "expected": 85,
            "hint": "Raw score equals mean plus z times standard deviation."
          }
        ]
      },
      {
        "label": "COMPUTED - A z-score of 0 in a normal distribution. Enter its percentile.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_3",
            "expected": 50,
            "hint": "Half of a normal distribution falls at or below the mean."
          }
        ]
      },
      {
        "label": "COMPUTED - A z-score of 1 in a normal distribution. Enter its percentile rounded to the nearest whole number.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_4",
            "expected": 84,
            "hint": "About eighty-four percent falls at or below one standard deviation above the mean."
          }
        ]
      },
      {
        "label": "COMPUTED - In a normal distribution, enter the approximate percent of scores within one standard deviation of the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_5",
            "expected": 68,
            "hint": "Use the empirical rule."
          }
        ]
      },
      {
        "label": "COMPUTED - X: 1, 2, 3, 4. Y: 2, 4, 6, 8. Enter Pearson r.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_6",
            "expected": 1.0,
            "hint": "Y doubles X exactly, a perfect positive linear pattern."
          }
        ]
      },
      {
        "label": "COMPUTED - X: 1, 2, 3, 4. Y: 8, 6, 4, 2. Enter Pearson r.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_7",
            "expected": -1.0,
            "hint": "Y falls exactly as X rises, a perfect negative linear pattern."
          }
        ]
      },
      {
        "label": "COMPUTED - X: 1, 2, 3, 4, 5. Y: 5, 4, 3, 2, 1. Enter the direction code: 1 for positive, 2 for negative, 3 for near zero.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_8",
            "expected": 2,
            "hint": "As X rises, Y falls consistently."
          }
        ]
      },
      {
        "label": "COMPUTED - Pearson r equals 0.5. Enter the percent of shared variance.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "z-scores-and-correlation_9",
            "expected": 25.0,
            "hint": "Square r, then multiply by one hundred."
          }
        ]
      }
    ]
  },
  {
    "id": "inference-decisions",
    "title": "Inference Decisions Lab",
    "introHtml": "<p>A fictional analyst is checking test decisions and effect sizes for small studies. Compute each decision or value from the numbers given.</p>",
    "taskHtml": "<p>Use alpha 0.05 for decision rows: enter 1 to reject the null hypothesis or 2 to fail to reject it. Compute other rows from the formulas in the hints.</p><p>Enter the option number or computed value for each row. Download the CSV workpaper if you want to work on paper first.</p>",
    "headers": [
      "Decision point",
      "Your call"
    ],
    "passing": 70,
    "csvFilename": "inference-decisions.csv",
    "csv": "Decision point,Your answer\n\"COMPUTED - Alpha 0.05, p-value 0.03. Enter the decision code: 1 to reject the null, 2 to fail to reject.\",\n\"COMPUTED - Alpha 0.05, p-value 0.20. Enter the decision code: 1 to reject the null, 2 to fail to reject.\",\n\"COMPUTED - Alpha 0.05, p-value 0.049. Enter the decision code: 1 to reject the null, 2 to fail to reject.\",\n\"COMPUTED - Alpha 0.05, p-value 0.051. Enter the decision code: 1 to reject the null, 2 to fail to reject.\",\n\"COMPUTED - Population standard deviation 20, sample size 100. Enter the standard error of the mean.\",\n\"COMPUTED - Population standard deviation 12, sample size 36. Enter the standard error of the mean.\",\n\"COMPUTED - Group means 84 and 79, pooled standard deviation 10. Enter Cohen's d.\",\n\"COMPUTED - Group means 60 and 50, pooled standard deviation 5. Enter Cohen's d.\",\n\"COMPUTED - A contingency table cell has row total 40, column total 30, and grand total 120. Enter the expected count under independence.\",\n\"COMPUTED - Between-group mean square 30, within-group mean square 10. Enter the F ratio.\",\n",
    "rows": [
      {
        "label": "COMPUTED - Alpha 0.05, p-value 0.03. Enter the decision code: 1 to reject the null, 2 to fail to reject.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_0",
            "expected": 1,
            "hint": "Reject when the p-value is at or below alpha."
          }
        ]
      },
      {
        "label": "COMPUTED - Alpha 0.05, p-value 0.20. Enter the decision code: 1 to reject the null, 2 to fail to reject.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_1",
            "expected": 2,
            "hint": "Fail to reject when the p-value exceeds alpha."
          }
        ]
      },
      {
        "label": "COMPUTED - Alpha 0.05, p-value 0.049. Enter the decision code: 1 to reject the null, 2 to fail to reject.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_2",
            "expected": 1,
            "hint": "Compare 0.049 with 0.05 carefully."
          }
        ]
      },
      {
        "label": "COMPUTED - Alpha 0.05, p-value 0.051. Enter the decision code: 1 to reject the null, 2 to fail to reject.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_3",
            "expected": 2,
            "hint": "Compare 0.051 with 0.05 carefully."
          }
        ]
      },
      {
        "label": "COMPUTED - Population standard deviation 20, sample size 100. Enter the standard error of the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_4",
            "expected": 2.0,
            "hint": "Divide the standard deviation by the square root of the sample size."
          }
        ]
      },
      {
        "label": "COMPUTED - Population standard deviation 12, sample size 36. Enter the standard error of the mean.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_5",
            "expected": 2.0,
            "hint": "The square root of 36 is 6."
          }
        ]
      },
      {
        "label": "COMPUTED - Group means 84 and 79, pooled standard deviation 10. Enter Cohen's d.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_6",
            "expected": 0.5,
            "hint": "Divide the mean difference by the pooled standard deviation."
          }
        ]
      },
      {
        "label": "COMPUTED - Group means 60 and 50, pooled standard deviation 5. Enter Cohen's d.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_7",
            "expected": 2.0,
            "hint": "Divide the mean difference by the pooled standard deviation."
          }
        ]
      },
      {
        "label": "COMPUTED - A contingency table cell has row total 40, column total 30, and grand total 120. Enter the expected count under independence.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_8",
            "expected": 10.0,
            "hint": "Multiply row and column totals, then divide by the grand total."
          }
        ]
      },
      {
        "label": "COMPUTED - Between-group mean square 30, within-group mean square 10. Enter the F ratio.",
        "cells": [
          ""
        ],
        "inputs": [
          {
            "col": 1,
            "key": "inference-decisions_9",
            "expected": 3.0,
            "hint": "Divide between-group by within-group mean square."
          }
        ]
      }
    ]
  }
];
