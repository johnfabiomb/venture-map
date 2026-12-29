// src/app/map/core/models/enums.ts
var Difficulty = { Easy: "easy", Moderate: "moderate", Hard: "hard" };
var Island = { Malta: "malta", Gozo: "gozo", Comino: "comino" };
var MapPointType = { Destination: "destination", Parking: "parking", Waypoint: "waypoint" };
var GroupStatus = {
  Open: "open",
  Full: "full",
  Exploring: "exploring",
  Cancelled: "cancelled",
  Completed: "completed",
  Archived: "archived"
};
var GroupRole = { Leader: "leader", Member: "member" };
var UserRole = { Explorer: "explorer", Admin: "admin", Guide: "guide" };
var ExperienceType = {
  Wakeboard: "wakeboard",
  Wakesurf: "wakesurf",
  Wakefoil: "wakefoil",
  Tube: "tube",
  Buggy: "buggy",
  Quad: "quad",
  TukTuk: "tuktuk",
  Jeep: "jeep",
  Boat: "boat",
  Kayak: "kayak",
  Dive: "dive",
  Stay: "stay"
};
var EventCategory = {
  Party: "party",
  PoolBeach: "pool-beach",
  Nightlife: "nightlife",
  ConcertFestival: "concert-festival",
  Boat: "boat"
};

// src/app/map/core/models/group.model.ts
var CooldownError = class extends Error {
  constructor(secondsLeft) {
    super(`Please wait ${secondsLeft}s before sending again.`);
    this.secondsLeft = secondsLeft;
    this.name = "CooldownError";
  }
};
var SpamMutedError = class extends Error {
  constructor(minutesLeft) {
    super(`You've been muted for ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"}.`);
    this.minutesLeft = minutesLeft;
    this.name = "SpamMutedError";
  }
};
var GroupFullError = class extends Error {
  constructor() {
    super("This group is already full.");
    this.name = "GroupFullError";
  }
};
var LeaderMustTransferError = class extends Error {
  constructor() {
    super("You must transfer leadership before leaving the group.");
    this.name = "LeaderMustTransferError";
  }
};
var AlreadyHasActiveGroupError = class extends Error {
  constructor() {
    super("You already have an active group. Cancel or complete it before creating a new one.");
    this.name = "AlreadyHasActiveGroupError";
  }
};

// src/app/map/core/models/community.model.ts
var CommunityError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
};

export {
  Difficulty,
  Island,
  MapPointType,
  GroupStatus,
  GroupRole,
  UserRole,
  ExperienceType,
  EventCategory,
  CooldownError,
  SpamMutedError,
  GroupFullError,
  LeaderMustTransferError,
  AlreadyHasActiveGroupError,
  CommunityError
};
//# sourceMappingURL=chunk-Y4H4IA7B.js.map
