import axios from 'axios'

const BUNGIE_API_BASE = 'https://www.bungie.net/Platform'

export interface BungieApiResponse<T> {
  Response: T
  ErrorCode: number
  ThrottleSeconds: number
  ErrorStatus: string
  Message: string
  MessageData: Record<string, string>
}

export interface DestinyItemDefinition {
  hash: number
  displayProperties: {
    name: string
    description: string
    icon: string
    hasIcon: boolean
  }
  itemType: number
  itemSubType: number
  classType: number
  rarity: {
    displayValue: string
    value: number
  }
  quality: {
    itemLevels: number[]
    qualityLevel: number
    infusionCategoryName: string
    infusionCategoryHash: number
    infusionCategoryHashes: number[]
    progressionLevelRequirementHash: number
  }
  defaultDamageType: number
  defaultDamageTypeHash: number
  isWrapper: boolean
  tierType: number
  tierTypeName: string
  tierTypeHash: number
  collectibleHash: number
  equippingBlock?: {
    uniqueLabel: string
    uniqueLabelHash: number
    equipmentSlotTypeHash: number
    attributes: number
    ammoType: number
    displayStrings: string[]
  }
  inventory?: {
    tierType: number
    tierTypeName: string
    tierTypeHash: number
    stackUniqueLabel: string
    maxStackSize: number
    isStackable: boolean
    expirationTooltip: string
    expirationInOrbitMessage: string
  }
  stats?: {
    disablePrimaryStatDisplay: boolean
    statGroupHash: number
    stats: Record<string, {
      statHash: number
      value: number
      minimum: number
      maximum: number
      displayMaximum: number
    }>
    hasDisplayableStats: boolean
    primaryBaseStatHash: number
  }
  itemTypeDisplayName: string
  itemTypeAndTierDisplayName: string
  displaySource: string
  tooltipStyle: string
  equippable: boolean
  damageTypeHashes: number[]
  damageTypes: number[]
  breakerType: number
  breakerTypeHash: number
  isPreview: boolean
  previewVendorHash: number
  iconWatermark: string
  iconWatermarkShelved: string
  backgroundColor: {
    colorHash: number
    red: number
    green: number
    blue: number
    alpha: number
  }
  screenshot: string
  uiItemDisplayStyle: string
}

export interface DestinyManifest {
  version: string
  mobileAssetContentPath: string
  mobileGearAssetDataBases: Array<{
    version: number
    path: string
  }>
  mobileGearCDN: {
    Geometry: string
    Texture: string
    PlateRegion: string
    Gear: string
    Shader: string
  }
  mobileWorldContentPaths: Record<string, string>
  mobileClanBannerDatabasePath: string
}

class BungieApiClient {
  private apiKey: string
  private baseURL: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
    this.baseURL = BUNGIE_API_BASE
  }

  private async makeRequest<T>(endpoint: string): Promise<BungieApiResponse<T>> {
    try {
      const response = await axios.get(`${this.baseURL}${endpoint}`, {
        headers: {
          'X-API-Key': this.apiKey,
          'Content-Type': 'application/json',
        },
      })
      return response.data
    } catch (error) {
      console.error('Bungie API Error:', error)
      throw new Error('Failed to fetch data from Bungie API')
    }
  }

  async getManifest(): Promise<BungieApiResponse<DestinyManifest>> {
    return this.makeRequest<DestinyManifest>('/Destiny2/Manifest/')
  }

  async getItemDefinition(itemHash: number): Promise<BungieApiResponse<DestinyItemDefinition>> {
    return this.makeRequest<DestinyItemDefinition>(`/Destiny2/Manifest/DestinyInventoryItemDefinition/${itemHash}/`)
  }

  async searchItems(query: string, itemType?: number): Promise<BungieApiResponse<DestinyItemDefinition[]>> {
    // This would need to be implemented based on Bungie's search API
    // For now, we'll return a mock response
    return {
      Response: [],
      ErrorCode: 1,
      ThrottleSeconds: 0,
      ErrorStatus: 'Success',
      Message: 'Search functionality not yet implemented',
      MessageData: {}
    }
  }

  async getPlayerProfile(membershipType: number, membershipId: string): Promise<any> {
    return this.makeRequest(`/Destiny2/${membershipType}/Profile/${membershipId}/`)
  }

  async getCharacter(membershipType: number, membershipId: string, characterId: string): Promise<any> {
    return this.makeRequest(`/Destiny2/${membershipType}/Profile/${membershipId}/Character/${characterId}/`)
  }
}

// Create a singleton instance
const bungieApiKey = process.env.BUNGIE_API_KEY || ''
export const bungieApi = new BungieApiClient(bungieApiKey)

// Utility functions for common operations
export const getItemIconUrl = (iconPath: string): string => {
  if (!iconPath) return '/icons/default-item.png'
  return `https://www.bungie.net${iconPath}`
}

export const getItemRarityColor = (rarity: number): string => {
  switch (rarity) {
    case 0: return 'text-gray-400' // Common
    case 1: return 'text-green-400' // Uncommon
    case 2: return 'text-blue-400' // Rare
    case 3: return 'text-purple-400' // Legendary
    case 4: return 'text-yellow-400' // Exotic
    default: return 'text-gray-400'
  }
}

export const getItemRarityName = (rarity: number): string => {
  switch (rarity) {
    case 0: return 'Common'
    case 1: return 'Uncommon'
    case 2: return 'Rare'
    case 3: return 'Legendary'
    case 4: return 'Exotic'
    default: return 'Unknown'
  }
}

export const getClassTypeName = (classType: number): string => {
  switch (classType) {
    case 0: return 'Titan'
    case 1: return 'Hunter'
    case 2: return 'Warlock'
    default: return 'Unknown'
  }
}

export const getItemSlotName = (slotHash: number): string => {
  // This would need to be mapped based on Bungie's equipment slot definitions
  switch (slotHash) {
    case 3448274439: return 'Helmet'
    case 3551918588: return 'Gauntlets'
    case 14239492: return 'Chest'
    case 20886954: return 'Legs'
    case 1107761855: return 'Class Item'
    default: return 'Unknown'
  }
}
