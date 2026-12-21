// No Cure, No Pay (PMP). It sits beside the recorded PMP book and doesn't replace it.
// Domains and task codes are the ones engine.js uses for the first PMP book (its TASKNAMES), so both books score the same outline.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.salvage=D.salvage||{};
C.full=C.full||[];C.ref=C.ref||[];C.mock=C.mock||[];C.cast=C.cast||[];
C.meta={
  DOMS:["People","Process","Business Environment"],
  TASKNAMES:{P1:"Develop a common vision",P2:"Manage conflicts",P3:"Lead the project team",P4:"Engage stakeholders",P5:"Align stakeholder expectations",P6:"Manage stakeholder expectations",P7:"Help ensure knowledge transfer",P8:"Plan and manage communication",R1:"Integrated plan and plan delivery",R2:"Develop and manage scope",R3:"Value-based delivery",R4:"Plan and manage resources",R5:"Plan and manage procurement",R6:"Plan and manage finance",R7:"Plan and optimize quality",R8:"Plan and manage schedule",R9:"Evaluate project status",R10:"Manage project closure",B1:"Project governance",B2:"Project compliance",B3:"Manage and control changes",B4:"Remove impediments, manage issues",B5:"Plan and manage risk",B6:"Continuous improvement",B7:"Support organizational change",B8:"External business environment"},
  BASE_CAST:[["Tamsin Pascoe","You. A salvor, 30. She used to be the one they called."],["Jory Pascoe","Her twin, eleven minutes older. Works for the ship's insurer."],["Bastian Selby","Owns the Halcyon."],["Greer","The government's salvage officer."]],
  FULL_CAST_EXTRA:[]
};
})();
