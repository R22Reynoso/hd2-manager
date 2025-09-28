import { configureStore, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Loadout } from './types'

interface State {
  favorites: string[]
  loadout: Loadout
}

const initialState: State = {
  favorites: [],
  loadout: {
    stratagems: [],
    primary: 'AR-23 Liberator',
    secondary: 'P-2 Peacemaker',
    throwable: 'Frag Grenade',
    armorType: 'Media'
  }
}

const slice = createSlice({
  name: 'hd2',
  initialState,
  reducers: {
    toggleFavorite: (s, { payload }: PayloadAction<string>) => {
      const i = s.favorites.indexOf(payload)
      if (i >= 0) s.favorites.splice(i, 1)
      else s.favorites.push(payload)
    },
    toggleStratagemInLoadout: (s, { payload }: PayloadAction<string>) => {
      const arr = s.loadout.stratagems
      const i = arr.indexOf(payload)
      if (i >= 0) arr.splice(i, 1)
      else if (arr.length < 4) arr.push(payload)
    },
    setLoadoutField: (
      s,
      { payload }: PayloadAction<{ key: keyof Loadout; value: string }>
    ) => {
      // Cast porque todos los campos del UI son string en selects
      (s.loadout[payload.key] as string) = payload.value
    },
    resetLoadout: (s) => {
      s.loadout = {
        stratagems: [],
        
        primary: 'AR-23 Liberator',
        secondary: 'P-2 Peacemaker',
        throwable: 'Frag Grenade',
        armorType: 'Media'
      }
    }
  

  }
})

export const {
  toggleFavorite,
  toggleStratagemInLoadout,
  setLoadoutField,
  resetLoadout
} = slice.actions

export const store = configureStore({ reducer: slice.reducer })

// Tipos de Redux para TS
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
