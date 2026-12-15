import type { StorySource } from "./types";

export const story251: StorySource = {
  id: "A251",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Travel planning",
  headline: [
    "Dictate a travel prompt",
    "with fixed dates and flexible stops"
  ],
  summary: "Dictate confirmed times separately from preferences. Ask for two itineraries under the same constraints, including travel time, and check both against the bookings yourself. Leave anything that needs a current timetable unconfirmed.",
  cover: {
    type: "mind-map",
    title: "Two options for a fictional visit",
    topic: "Lake Town",
    branches: [
      {
        label: "Fixed dates",
        detail: "Arrive May 10 at noon and depart May 12 at 2 PM in 2027, local time."
      },
      {
        label: "Commitments",
        detail: "Keep May 11 from 10 AM to noon for a class. Reach the station by 1 PM on May 12."
      },
      {
        label: "Preferences",
        detail: "Try a garden in one plan and a gallery in the other. Drop either if needed."
      }
    ]
  },
  lead: "A travel assistant gives you the garden you wanted and quietly moves your class to the afternoon. The itinerary looks better that way. The instructor has other plans.",
  chapters: [
    {
      label: "Prompt",
      title: "Speak the bookings before the wish list",
      body: [
        "In a note, dictate the trip boundaries first. In a second take add the class and the station deadline. Finish with the optional stops. Compare dates, AM and PM against your reservations before sending anything. Keep booking references out.",
        {
          label: "Prompt to adapt · Edited by hand",
          template: "Suggest two itineraries for Lake Town, May 10–12, 2027. Use local time. I arrive at the station at noon on May 10 and depart at 2 PM on May 12. Be back at the station by 1 PM. Keep May 11 from 10 AM to noon for my class. Allow time to reach it.\nKeep those commitments in both versions. Try a garden in A and a gallery in B. Omit optional stops that conflict. Show travel time and flag unverified hours or journeys. If information is missing, ask for it."
        }
      ]
    },
    {
      label: "Two replies",
      title: "Check the return journey backward",
      body: [
        "Suppose A proposes the garden on May 10 at 3 PM, with a 30-minute transfer from the station. That fits the arrival window. You still need to verify the opening hours and route.",
        "B includes a gallery visit until 12:45 PM on May 12 with a 30-minute journey back. Arrival at 1:15 PM misses your deadline. End the visit by 12:30 PM if that journey is confirmed, or drop it. Check May 11 in each version too. A stop ending at 9:50 AM with a 20-minute walk to class would put you ten minutes late. Keep the 10 AM class fixed and shorten or remove the stop."
      ]
    }
  ],
  cta: [
    "Move the",
    "station deadline.",
    "Change the cutoff to 12:45 PM in the prompt. With the same half-hour journey, the gallery visit now has to end by 12:15 PM."
  ],
  related: [
    "A411",
    "A239"
  ]
};
