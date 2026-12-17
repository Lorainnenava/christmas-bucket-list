export interface ActivityInput { name: string; description: string }
export interface Activity extends ActivityInput { id: string; completedOn: string | null; deletedOn?: string }
/** Copia de la actividad sorteada: el historial sobrevive a ediciones o borrados. */
export interface DailyDraw extends ActivityInput { activityId: string }
export interface Season { activities: Activity[]; draws: Record<string, DailyDraw> }
export interface AppData { version: 1; seasons: Record<string, Season> }
