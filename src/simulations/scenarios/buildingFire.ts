import type { SimulationScenario } from '../engine/types';

export const buildingFireScenario: SimulationScenario = {
  id: 'building-fire',
  title: 'Building Fire — 4th Floor Academic & Office Block',
  shortTitle: 'Building Fire',
  location: '4th Floor Wing B, Multi-Storey Institute & Office Complex, Bengaluru',
  setting:
    'Late afternoon workday. Air conditioning is running, glass partitions line the corridor, and colleagues are working at their desks.',
  summary:
    'Practise early smoke recognition, evaluating reassuring but unverified floor announcements, safe stairwell egress, and assisting an injured colleague without entering hazardous smoke.',
  focusSkills: [
    'Early Initiative',
    'Evaluating Authority Announcements',
    'Door Heat Check & Low Evacuation',
    'Refuge vs Lift Avoidance',
  ],
  durationSeconds: 180,
  openingSeconds: 15,
  openingHotspot: {
    id: 'corridor-duct-haze',
    label: 'Inspect faint grey haze near corridor AC return vent',
    detailNote:
      'A thin, acrid wisp of haze and warm air is drifting from the ceiling return grille near the server pantry.',
  },
  firstNodeId: 'fire-node-1',
  nodes: {
    'fire-node-1': {
      id: 'fire-node-1',
      stageLabel: 'Initial Smoke Detection & Floor Announcement',
      sceneCue: 'haze-duct',
      narrative:
        'A light burning-plastic odour is now noticeable near the pantry end of the corridor. A floor intercom chime sounds calmly across the office.',
      dialogue: {
        speaker: 'Mr. Kulkarni',
        role: 'Floor Operations Supervisor',
        line: 'Everyone, please remain on this floor at your desks. Maintenance is checking an electrical smell near the shaft. Wait for further confirmation before leaving.',
        isMisleadingAuthority: true,
        evaluationNote:
          'Calm, authoritative announcements to "stay put and wait for confirmation" can cause fatal egress delays when unverified smoke is already spreading through HVAC ducts.',
      },
      choices: [
        {
          id: 'bf-1-stay',
          label: 'Stay at your desk and wait for Mr. Kulkarni’s follow-up announcement.',
          nextNodeId: 'fire-node-2',
          delayAddedSeconds: 30,
          dangerDelta: 18,
          behaviouralTags: ['hesitation', 'misinformation_trust'],
          consequence:
            'Waiting 30 seconds allowed smoke from the pantry electrical duct to thicken into the main corridor, reducing visibility along the central exit path.',
          missedOpportunity:
            'Activating the manual call point and beginning immediate orderly evacuation while the corridor air was still clear.',
          saferAlternative:
            'Verify the corridor condition yourself, trigger the manual fire alarm call point if smoke is visible, and prepare to evacuate via the nearest staircase.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'bf-1-alarm-check',
          label: 'Trigger the manual fire alarm call point, alert nearby desks calmly, and move to inspect the stairwell door.',
          nextNodeId: 'fire-node-2',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['initiative', 'awareness', 'communication'],
          consequence:
            'Early activation of the manual call point alerted adjacent bays immediately, giving colleagues clear visibility before smoke thickened.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'bf-1-pack',
          label: 'Shut down your workstation properly, pack your laptop bag, and check emails from facilities.',
          nextNodeId: 'fire-node-2',
          delayAddedSeconds: 20,
          dangerDelta: 12,
          behaviouralTags: ['hesitation'],
          consequence:
            'Gathering personal equipment delayed your exit by 20 seconds while smoke continued to enter the ceiling plenum.',
          missedOpportunity:
            'Leaving belongings behind and alerting nearby colleagues immediately.',
          saferAlternative:
            'Leave bags and laptops behind; personal property can be replaced, whereas clean corridor air lasts only moments.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'fire-node-2': {
      id: 'fire-node-2',
      stageLabel: 'Exit Route Selection',
      sceneCue: 'corridor-smoke',
      narrative:
        'You reach the central lobby intersection. Two colleagues are standing near the passenger lifts pressing the down button because the stairwell door is closed.',
      dialogue: {
        speaker: 'Ananya',
        role: 'Project Analyst',
        line: 'The lift is still working and shows 2nd floor! It will get us down much faster than four flights of stairs.',
        isMisleadingAuthority: false,
        evaluationNote:
          'Passenger lifts can stall on the fire floor, fill with shaft smoke, or lose power without warning during a fire.',
      },
      choices: [
        {
          id: 'bf-2-lift',
          label: 'Step into the passenger lift with the others since power is still on.',
          nextNodeId: 'fire-node-3',
          delayAddedSeconds: 25,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk', 'evacuation_judgement'],
          consequence:
            'The lift paused between floors when the main breaker tripped, trapping occupants briefly in dark, smoky shaft air before emergency release.',
          missedOpportunity:
            'Directing colleagues away from the lift lobby toward the protected fire exit stairwell.',
          saferAlternative:
            'Never use lifts during a fire. Test the closed stairwell door with the back of your hand and use the stairs.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'bf-2-door-check',
          label: 'Warn them away from the lift, feel the closed stairwell door and latch with the back of your hand before opening.',
          nextNodeId: 'fire-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'evacuation_judgement', 'communication'],
          consequence:
            'Testing the door with the back of your hand confirmed the stairwell was cool and pressurised, and prevented colleagues from boarding the lift.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'bf-2-yank-open',
          label: 'Pull the stairwell door wide open immediately without checking its temperature.',
          nextNodeId: 'fire-node-3',
          delayAddedSeconds: 10,
          dangerDelta: 10,
          behaviouralTags: ['evacuation_judgement'],
          consequence:
            'Opening an untested fire door can expose you to sudden heat or allow corridor smoke to rush into the stairwell if propped open.',
          missedOpportunity:
            'Checking the door surface with the back of the hand first and ensuring the self-closer shuts behind you.',
          saferAlternative:
            'Always touch a closed door lightly with the back of your hand before opening; if cool, open cautiously and close it firmly behind you.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'fire-node-3': {
      id: 'fire-node-3',
      stageLabel: 'Assisting a Colleague in Lower Corridor Smoke',
      sceneCue: 'stairwell-landing',
      narrative:
        'On the 3rd floor landing, smoke is drifting under a corridor door. A colleague, Vivek, has twisted his ankle on the steps and is struggling to walk quickly.',
      dialogue: {
        speaker: 'Vivek',
        role: 'Colleague',
        line: 'Go ahead without me—my ankle is swollen. Maybe I should go back into the 3rd floor break room for water.',
        isMisleadingAuthority: false,
        evaluationNote:
          'Walking back into an unpressurised office floor exposes a person to toxic smoke; clear stairwell landings or marked refuge areas are far safer.',
      },
      choices: [
        {
          id: 'bf-3-assist-stair',
          label: 'Support Vivek down the handrail side, keeping low where smoke appears, or settle him at the protected stairwell refuge landing while alerting assembly marshals.',
          nextNodeId: 'fire-node-4',
          delayAddedSeconds: 5,
          dangerDelta: 0,
          behaviouralTags: ['responsible_assistance', 'communication'],
          consequence:
            'Keeping Vivek inside the protected fire stairwell and informing responders of his exact landing enabled safe assisted evacuation without secondary smoke exposure.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'bf-3-back-room',
          label: 'Help Vivek back into the 3rd floor break room to wait with a wet cloth.',
          nextNodeId: 'fire-node-4',
          delayAddedSeconds: 20,
          dangerDelta: 20,
          behaviouralTags: ['unsafe_risk', 'evacuation_judgement'],
          consequence:
            'Returning onto the office floor moved both of you out of the fire-rated stairwell and into an area with rapidly accumulating carbon monoxide.',
          missedOpportunity:
            'Remaining inside the protected fire stairwell or continuing steadily downward.',
          saferAlternative:
            'Never re-enter an active fire floor. Keep injured individuals inside the protected stairwell landing or refuge zone and notify fire personnel immediately.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'bf-3-leave-unreported',
          label: 'Leave Vivek on the landing without telling anyone so you can exit as fast as possible.',
          nextNodeId: 'fire-node-4',
          delayAddedSeconds: 0,
          dangerDelta: 10,
          behaviouralTags: ['hesitation'],
          consequence:
            'You exited quickly, but emergency crews had no information about Vivek’s location on the 3rd floor landing during initial sweep.',
          missedOpportunity:
            'Communicating his exact floor and stairwell location to emergency responders or assisting him down safely.',
          saferAlternative:
            'If you cannot physically carry someone down, keep them in the protected stairwell landing and immediately report their exact floor to responders.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'fire-node-4': {
      id: 'fire-node-4',
      stageLabel: 'Assembly Point & Emergency Communication',
      sceneCue: 'assembly-exterior',
      narrative:
        'You reach the ground-floor exit courtyard. Several people are standing right beside the building glass entrance filming the smoke on their phones.',
      choices: [
        {
          id: 'bf-4-call-112',
          label: 'Move clear of the building perimeter to the designated assembly area, confirm whether 112 / 101 has been called, and share floor details and Vivek’s location.',
          nextNodeId: null,
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['communication', 'awareness', 'responsible_assistance'],
          consequence:
            'Moving clear of falling glass and keeping access lanes open allowed arriving fire tenders direct entry, with accurate floor and casualty location details.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'bf-4-film-entrance',
          label: 'Stay near the main glass entrance to check who else comes out and record video.',
          nextNodeId: null,
          delayAddedSeconds: 15,
          dangerDelta: 15,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Crowding near the entrance blocked fire-service hose access and placed bystanders within range of shattering heated glass.',
          missedOpportunity:
            'Clearing the driveway and reporting exact floor status to arriving responders.',
          saferAlternative:
            'Move well away from building facades and glass panels, keep fire tender routes unobstructed, and verify 112 / 101 has been notified.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'bf-4-reenter',
          label: 'Walk back inside the ground lobby to retrieve forgotten bags now that you know where the fire is.',
          nextNodeId: null,
          delayAddedSeconds: 20,
          dangerDelta: 22,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Re-entering an unverified fire building exposes you to flashover or smoke inhalation and forces fire crews to search for additional occupants.',
          missedOpportunity:
            'Remaining outside at the assembly point until fire authorities declare the building safe.',
          saferAlternative:
            'Once out, stay out. Never re-enter a burning or smoke-logged building for belongings.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
  },
  verifiedLessons: [
    'Do not wait passively for floor confirmation when physical signs of smoke or burning are present; activate the alarm and begin orderly egress.',
    'Never use elevators during a building fire; check closed stairwell doors with the back of your hand before opening.',
    'Stay low under smoke layers where air is cooler and clearer, and close doors behind you to slow smoke spread.',
    'Once outside, move well clear of glass facades and driveways, call 112 / 101 if not already alerted, and never re-enter the building.',
  ],
  officialSource: 'NDMA National Fire Safety Guidelines & National Building Code (NBC) Part IV',
};
