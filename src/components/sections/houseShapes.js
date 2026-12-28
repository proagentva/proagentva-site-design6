// Four house shapes, up to 52 units wide, standing on y = 0. Shared by the
// hero scene and the calculator.
export const HOUSES = [
  // gable front
  { wall: "M-20 0V-27L0-45 20-27V0Z", roof: "M-26-23-23-19 0-40 23-19 26-23 0-47Z", glass: "M-14-20h9v9h-9zM5-20h9v9H5zM-4-34h8v7h-8z", door: "M-4 0v-13h8V0Z" },
  // long ranch with chimney
  { wall: "M-24 0V-21H24V0Z", roof: "M-27-20-17-36H17L27-20ZM9-36v-7h7v7z", glass: "M-19-16h10v8h-10zM8-16h11v8H8z", door: "M-4 0v-14h8V0Z" },
  // two-storey with a lower wing
  { wall: "M-22 0V-36H4V0ZM4 0V-18H23V0Z", roof: "M-26-34-9-49 8-34ZM2-17 14-28 27-17Z", glass: "M-18-31h7v8h-7zM-7-31h7v8h-7zM-18-15h9v8h-9zM11-13h7v7h-7z", door: "M-5 0v-13h7V0Z" },
  // two gables
  { wall: "M-23 0V-22H23V0ZM-19-22-9-34 1-22Z", roof: "M-26-20-9-41 4-25H27V-20H4L-9-35-22-18ZM4-25 12-35H22L27-25Z", glass: "M-17-16h8v9h-8zM10-15h9v8h-9z", door: "M-3 0v-14h8V0Z" },
];
