import type { StorySource } from "./types";

export const story225: StorySource = {
  id: "A225",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Data requests",
  headline: [
    "Dictate SQL requirements",
    "without spelling out the query"
  ],
  summary: "Say what one output row represents before naming any tables. Dictate the inclusion rule and a sample result, then paste the exact column names from the schema. Give the analyst a small case that would expose double counting.",
  cover: {
    type: "comparison",
    title: "Counting orders that contain a book",
    criterion: "Check",
    options: [
      {
        label: "Speak the requirement"
      },
      {
        label: "Paste the identifiers"
      }
    ],
    rows: [
      {
        label: "Row",
        values: [
          "One row for each customer with a qualifying order.",
          "orders.customer_id"
        ]
      },
      {
        label: "Match",
        values: [
          "Include orders with at least one book line.",
          "lines.kind = 'book'"
        ]
      },
      {
        label: "Join",
        values: [
          "Match the line to its order.",
          "lines.order_id = orders.id"
        ]
      },
      {
        label: "Count",
        values: [
          "Count each qualifying order once.",
          "orders.id"
        ]
      }
    ]
  },
  lead: "A bookstore wants to count orders containing books. One customer buys a novel and a dictionary together. A perfectly readable report can count that sale twice if the analyst thinks each line represents another order.",
  chapters: [
    {
      label: "The voice note",
      title: "Name the unit twice",
      body: [
        "Say “One row per customer. Show the number of different orders that include a book.” Specify whether to include customers with no matches. Here we leave them out. We’re using all rows in a fictional fixture, with no date or payment filter.",
        "Stop the recording. Copy the identifiers into a separate block. If your system uses a different name for the order key, replace it in the join and in the example.",
        {
          label: "Tiny input and expected output",
          template: "orders (id, customer_id)\n31, C7\n32, C7\n33, C8\n\nlines (order_id, kind)\n31, book\n31, book\n32, book\n33, pen\n\nExpected (customer_id, book_order_count)\nC7, 2"
        }
      ]
    },
    {
      label: "The result",
      title: "Ask where the third book went",
      body: [
        "The first two book lines share order 31. Order 32 adds one more order. C8 has a pen, so the expected output has one row. If the result shows C7 with three, ask whether the count was taken after matching individual lines.",
        "For a second test, change the pen to a book. You should now get a new row for C8 with a count of one. C7 stays at two.",
        "During a migration, run the same example against both copies. Matching totals are a first check. Compare the order IDs too, since two different pairs can both add up to two."
      ]
    }
  ],
  cta: [
    "Add a",
    "third book.",
    "Put one more book line on order 31 in the sample. The expected count for C7 should stay at two."
  ],
  related: [
    "A241",
    "A234"
  ]
};
