export interface ArmbandItemModel {
  id: number
  name: string
  description: string
  image: string
  price: number
  category: string
}

export interface ArmbandCategoriesModel {
  id: number
  name: string
  armbands: ArmbandItemModel[]
}
