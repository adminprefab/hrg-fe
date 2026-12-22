import { competitiveGuides } from './competitiveGuides';
import { regionalGuides } from './regionalGuides';
/** @type {Array<{slug:string,title:string,description:string,intro:string,sections:Array<[string,string[]]>,datePublished?:string,dateModified?:string,sources?:string[][],related?:string[][],video?:{src:string,poster:string,captions:string,duration:string,label:string}}>} */
export const planningGuides = [
  {
    "slug": "prefab-adu-cost",
    "title": "What does a prefab ADU cost all in?",
    "description": "Planning a backyard house, guest house or ADU? Compare 400, 500, 800 and 1,200 sq. ft. materials-and-delivery budgets, then see what permits, hookups and construction add.",
    "intro": "For an 800 sq. ft. ADU, HRG’s materials planning rate puts the panel package at $80,000 and delivery at $17,600. To work out the all-in cost for your lot, add the design and permit scope plus a contractor’s price for the on-site work.",
    "dateModified": "2026-12-02",
    "budgetRows": [
      [400, "$40,000", "$8,800", "$48,800"],
      [500, "$50,000", "$11,000", "$61,000"],
      [800, "$80,000", "$17,600", "$97,600"],
      [1200, "$120,000", "$26,400", "$146,400"]
    ],
    "sections": [
      [
        "Start with the same scope",
        [
          "HRG offers prefab materials and coordinated project services. Materials are produced off-site and assembled on your property. The advertised materials price is not an installed project price. Before comparing two quotes, ask whether both include the same floor area, finishes, delivery and site work.",
          "Use the selected model and finish schedule as your starting point. Then request a written list of included items, allowances, exclusions and who is responsible for each part of the project."
        ]
      ],
      [
        "How the materials and delivery examples are calculated",
        [
          "At the current $100 per square foot materials planning rate, delivery calculated at 22% adds $22 per square foot. Materials plus delivery therefore total $122 per square foot before other project costs.",
          "Design, approvals, site preparation, foundation, utilities, assembly, selected upgrades and other property requirements must still be accounted for. Confirm package contents, delivery access and unloading responsibilities in writing before ordering."
        ]
      ],
      [
        "Build the budget in layers",
        [
          "Building package: the selected prefabricated components and included finishes. Confirm exactly what comes with the model and what is optional.",
          "Design and approvals: property review, drawings, engineering, permit applications and agency fees. Requirements and fees depend on the property and jurisdiction.",
          "Delivery and access: freight, unloading, equipment and access planning. A narrow driveway, overhead lines or a difficult staging area can change the delivery plan.",
          "Site and installation: demolition where needed, grading, foundation, utilities, assembly and finishing by your hired contractor. Ask about utility upgrades and work outside the building footprint.",
          "Contingency: a separate allowance for unresolved site conditions or owner changes. Agree how additional work will be approved before it begins."
        ]
      ],
      [
        "Does the ADU kit price include the foundation and utility hookups?",
        [
          "The $97,600 example covers the materials package and delivery for 800 sq. ft. Ask your contractor to show what the foundation costs on your lot, where the water and sewer connect, and whether the electrical service needs work. Add the applicable design, engineering, city fees and on-site assembly to see the budget through move-in.",
          "If one estimate says “site work included,” ask where each utility run starts and ends. Trenching from the house to the ADU, connecting at the street and putting back a driveway are different scopes. Use the same drawing and utility route when you compare bids."
        ]
      ],
      [
        "Who unloads the panels if the truck can’t get up my driveway?",
        [
          "The delivery percentage alone does not assign unloading. Before ordering, agree in writing where the truck stops, who receives the panels, who books lifting equipment if needed, and who pays for the move from the truck to the foundation.",
          "Send photos of the approach from the street, the narrowest gate or turn, overhead obstructions and the space available to stage panels. Include the slope and any access limits. HRG and the owner’s licensed contractor can use those details to confirm the delivery plan and identify costs that still need a bid."
        ]
      ],
      [
        "What changes the estimate most?",
        [
          "Two properties with the same floor plan can have different project budgets. Slope, soils, foundation requirements, sewer or septic conditions, utility distance and site access all affect scope. Finish choices and a larger floor area can also change the building package.",
          "A planning estimate helps you decide whether to investigate. A contractor bid and signed scope establish the construction work being purchased. Keep those stages distinct when evaluating affordability."
        ]
      ],
      [
        "Bring these details to your property review",
        [
          "Share the property address, intended use, preferred floor plan or size, target budget and timing. Include site photos and any survey, utility information or existing plans you already have. Say whether you want materials only or help coordinating the project.",
          "HRG is not the general contractor. The homeowner hires the contractor responsible for construction. The property review helps define responsibilities and the next information needed for a more useful estimate."
        ]
      ]
    ]
  },
  {
    "slug": "materials-only-vs-coordinated-project",
    "title": "Materials only or a coordinated prefab project?",
    "description": "Compare HRG prefab materials-only and coordinated project scopes, contractor responsibilities, approvals and the next step for your ADU.",
    "intro": "Choose the level of support around your project team. Materials only suits owners with a contractor and a plan for the site. A coordinated scope adds HRG planning and project support around the prefab package.",
    "sections": [
      [
        "When materials only makes sense",
        [
          "If you already have a contractor managing the property and construction, start by comparing the prefab package against their plans. Your team needs to confirm dimensions, engineering requirements, delivery access and installation responsibilities before ordering.",
          "Request a written package specification. Confirm how design, engineering and approval services are scoped, who orders site materials, and who manages utilities, foundation, assembly and inspections. Materials only should not be read as a finished home delivered ready to occupy."
        ]
      ],
      [
        "When to choose more coordination",
        [
          "A coordinated project scope can bring together feasibility, design, engineering, permitting, procurement and delivery planning. HRG coordinates around the selected prefab system and the owner's hired contractor.",
          "Agree the scope in writing before work starts. Confirm which services are included, who communicates with the permitting authority, who schedules each stage and which costs remain with the owner or contractor."
        ]
      ],
      [
        "Who does what?",
        [
          "HRG: supplies the agreed prefab package and delivers the planning or coordination services in its scope.",
          "Homeowner: approves the project, engages the general contractor and makes the decisions and payments assigned in the agreements.",
          "Hired contractor: manages the construction work in their contract, including applicable site work, assembly and installation.",
          "Local authority and utility providers: determine applicable approvals, inspections and connection requirements. Neither package selection nor coordination guarantees approval."
        ]
      ],
      [
        "Compare deliverables before comparing price",
        [
          "Ask each provider for the same list: design, engineering, permit work, fees, materials, delivery, foundation, utility connections, assembly, finishes and inspections. Mark every item included, excluded or awaiting a quote.",
          "If you already have a contractor, bring them into the scope discussion early. If you are starting from an empty lot or an initial idea, a property review is the first step toward defining the team and budget."
        ]
      ]
    ]
  },
  {
    "slug": "prefab-adu-property-checklist",
    "title": "Will a prefab ADU fit your property?",
    "description": "Prepare for an HRG property review with an ADU checklist covering site access, utilities, space, intended use, budget and project responsibilities.",
    "intro": "The right floor plan has to fit the property as well as your life. Start with the address, the intended use and the practical conditions that shape design, delivery and construction.",
    "related": [["plan-a-home-for-every-age", "Planning for accessibility? See the 10 rules for a home that works at 75."]],
    "sections": [
      [
        "Define how the space will be used",
        [
          "Tell the team whether you are planning space for family, a rental, a home addition or another use. Share the number of bedrooms, accessibility needs, storage priorities and the budget you want to work within.",
          "Compare floor plans around everyday use: the route through the kitchen, bathroom access, room sizes and furniture placement. A smaller layout may fit your needs, but floor area alone does not determine the complete project cost."
        ]
      ],
      [
        "Review the site, not just the footprint",
        [
          "Gather a survey or site plan if you have one. Note existing buildings, slopes, trees, easements and the location of utility connections. The applicable authority and project professionals need to assess what can be built.",
          "Take photos of the street, driveway and planned building area. Delivery vehicles, unloading equipment and crews need access and staging space. Flag overhead lines, gates and narrow passages early."
        ]
      ],
      [
        "Identify the questions that need an answer",
        [
          "What development standards and approvals apply to this specific property? Who will confirm them?",
          "Can the existing utilities support the proposed use, or are upgrades needed?",
          "What foundation, site preparation and drainage work will the contractor price?",
          "Which design decisions must be settled before engineering and procurement?",
          "Who is managing construction, inspections and final completion?"
        ]
      ],
      [
        "Start with a property review",
        [
          "Send the address, intended use, preferred size, budget and available property documents. HRG can discuss the prefab options and the information needed for the next stage.",
          "A website checklist is a planning aid, not a property approval. Feasibility, engineering and local review determine the final scope. HRG supplies prefab systems and coordination services; your hired contractor handles construction under their agreement."
        ]
      ]
    ]
  },
  {
    slug: "plan-a-home-for-every-age",
    title: "Plan a home that works at 75",
    description: "10 planning rules for a home you can stay in: a level entry, 36 inch doors, 48 inch halls, a curbless shower and more. Watch the 1 minute HRG video.",
    intro: "Most of what makes a home easy to live in later costs little while it is still a drawing, and turns into a remodel once it is built. These are the 10 things HRG checks on every plan.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    video: {
      src: "/guides/plan-for-every-age.mp4",
      poster: "/guides/plan-for-every-age.webp",
      captions: "/guides/plan-for-every-age.vtt",
      duration: "PT1M8S",
      label: "Plan a home that works at 75: the 10 rules in about a minute"
    },
    sections: [
      ["The 10 rules", [
        "1. Level entry from the garage. No step at the door. The garage slab is set for it before the pour, so ask early whether your city requires a curb.",
        "2. Primary bedroom on the main floor. It is the one rule that takes real floor area, and the one that decides whether you can stay.",
        "3. Laundry on the bedroom floor. Next to it, behind it or down the hall, but not a flight of stairs away.",
        "4. 36 inch interior doors. That leaves about 32 inches clear, enough for a walker or wheelchair.",
        "5. 48 inch everyday halls. Bedroom to bath and bedroom to kitchen. A wide door on a narrow hall is still hard to turn into.",
        "6. Bath and toilet-room doors swing out or slide. If someone falls inside, the door still opens. Toilet rooms get at least a 32 inch door.",
        "7. Solid blocking behind bath walls. Wood backing at every toilet, tub and shower, and along stairs and long halls for a second rail. Photograph it before drywall.",
        "8. A curbless shower. The floor is recessed where the shower goes, so the finished floor comes out flush.",
        "9. Stairs ready for a lift. A straight run with an outlet at the top or bottom, or two stacked closets sized to become an elevator later.",
        "10. Walk the plan at 75. Trace the route from the entry to the kitchen, bedroom and bath. A 5 foot turning circle should fit in the kitchen, primary bath and entry."
      ]],
      ["Which rules apply to a backyard home?", [
        "Most HRG backyard homes are one storey, so rules 2, 3 and 9 are met by the layout. The other seven apply to every plan, whatever its size."
      ]],
      ["When each decision is made", [
        "On the plan: bedroom and laundry location, hall widths, door sizes and swings, and the turning circles. These cost almost nothing to change on paper.",
        "Before the slab is poured or the floor is framed: the level entry and the recessed shower floor.",
        "Before drywall: blocking at baths, stairs and halls, and the outlet for a future stair lift."
      ]],
      ["Bring it to your plan review", [
        "Tell us if you plan to stay in the home long term, or if it is for a family member with limited mobility. These are planning choices, not a substitute for local code; your designer confirms the dimensions and details for your property."
      ]]
    ]
  },
  {
    slug: "san-diego-backyard-home-planning",
    title: "Can I build a backyard home in San Diego?",
    description: "Start planning a backyard home or ADU in the City of San Diego. Check jurisdiction, permits, slope, utilities and delivery before comparing plans or prices.",
    intro: "Start with your address and intended use. A small second home for family, a rental and a backyard office raise different questions. Confirm which agency reviews your property before you choose a plan.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    sourceNote: "Official City of San Diego resources, reviewed December 2, 2026. Confirm the latest rules for your property directly with the permitting authority.",
    sources: [
      ["City of San Diego: ADU and JADU permit guidance (Information Bulletin 400)", "https://www.sandiego.gov/development-services/forms-publications/information-bulletins/400"],
      ["City of San Diego: Building permit", "https://www.sandiego.gov/development-services/permits/building-permit"]
    ],
    sections: [
      ["Is my property in the City of San Diego?", ["A San Diego mailing address does not by itself tell you who issues your permit. Check whether your lot is in the City of San Diego, another city, or unincorporated San Diego County. This guide points to City of San Diego resources, not countywide rules."]],
      ["What should I check before choosing a floor plan?", ["Mark the existing home, potential backyard building area, slope and utility connection points on a sketch or survey. Note the narrowest driveway or gate and whether a delivery truck and installation crew can reach the site.", "If it is for a parent or long-term guest, think through entry steps, bathroom access and whether the space needs its own kitchen. Ask the permitting authority which rules apply to the intended use before ordering."]],
      ["What does a backyard home actually cost?", ["Ask for separate amounts for materials and freight, design and engineering, city fees, foundation, utilities and the contractor’s site work and assembly. A price for panels is not an installed price. Get written bids on the same scope after the site and plan assumptions are established."]],
      ["What can HRG help with?", ["The free Project Builder provides a planning estimate and conceptual preview, not a site approval. For an agreed scope, HRG can coordinate planning, design, engineering, permitting and prefab delivery. The owner hires a licensed contractor separately for site work and construction."]]
    ]
  },
  ...regionalGuides,
  ...competitiveGuides
];
