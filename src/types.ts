export type ArmorType = 'Ligera' | 'Media' | 'Pesada'

export interface Loadout {
  stratagems: string[]      // máx. 4 (controlado en el reducer)
  primary: string
  secondary: string
  throwable: string
  armorType: ArmorType
}
