import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface Images {
  id: number
  image_url: string
  title: string
  is_cover: boolean
  created_at: string
  venue_id: number
}

interface Location {
  id: number
  name: string
  description: string
  category: string
  address: string
  state: string
  district: string
  municipality: string
  capacity: number
  price: number
  amenities: string[]
  is_active: boolean
  is_available: boolean
  created_at: string
  images: Images[]
}

const initialState: Location = {
    id: 0,
    name: "",
    description: "",
    category: "",
    address: "",
    state: "",
    district: "",
    municipality: "",
    capacity: 0,
    price: 0,
    amenities: [],
    is_active: false,
    is_available: false,
    created_at: "",
    images: []
}

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<Location>) => {
      state.id = action.payload.id;
      state.name = action.payload.name;
      state.description = action.payload.description;
      state.category = action.payload.category;
      state.address = action.payload.address;
      state.state = action.payload.state;
      state.district = action.payload.district;
      state.municipality = action.payload.municipality;
      state.capacity = action.payload.capacity;
      state.price = action.payload.price;
      state.amenities = action.payload.amenities;
      state.is_active = action.payload.is_active;
      state.is_available = action.payload.is_available;
      state.created_at = action.payload.created_at;
      state.images = action.payload.images;
    },
  },
})

export const { setLocation } = locationSlice.actions
export default locationSlice.reducer