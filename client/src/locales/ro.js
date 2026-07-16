export default {
  // Navigation
  nav: {
    overview: 'Prezentare generală',
    inventory: 'Inventar',
    orders: 'Comenzi',
    finance: 'Finanțe',
    demandForecast: 'Prognoza cererii',
    companyName: 'Catalyst Components',
    subtitle: 'Sistem de gestionare a inventarului'
  },

  // Dashboard
  dashboard: {
    title: 'Prezentare generală',
    kpi: {
      title: 'Indicatori cheie de performanță',
      inventoryTurnover: 'Rata de rotație a stocurilor',
      ordersFulfilled: 'Comenzi finalizate',
      orderFillRate: 'Rata de onorare a comenzilor',
      revenue: 'Venituri (Comenzi)',
      revenueYTD: 'Venituri (Comenzi) de la începutul anului',
      revenueMTD: 'Venituri (Comenzi) de la începutul lunii',
      avgProcessingTime: 'Timp mediu de procesare (Zile)',
      goal: 'Obiectiv'
    },
    summary: {
      title: 'Rezumat'
    },
    orderHealth: {
      title: 'Starea comenzilor',
      totalOrders: 'Total comenzi',
      revenue: 'Venituri',
      avgOrderValue: 'Valoare medie comandă',
      onTimeRate: 'Rata livrărilor la timp',
      avgFulfillmentDays: 'Timp mediu de onorare (Zile)',
      total: 'Total'
    },
    ordersByMonth: {
      title: 'Comenzi pe lună'
    },
    inventoryValue: {
      title: 'Valoarea inventarului pe categorie'
    },
    inventoryShortages: {
      title: 'Lipsuri de stoc',
      noShortages: 'Nicio lipsă de stoc - toate comenzile pot fi onorate!',
      noData: 'Nu există date de inventar pentru filtrele selectate',
      orderId: 'ID comandă',
      sku: 'SKU',
      itemName: 'Denumire articol',
      quantityNeeded: 'Cantitate necesară',
      quantityAvailable: 'Cantitate disponibilă',
      shortage: 'Lipsă',
      daysDelayed: 'Zile de întârziere',
      priority: 'Prioritate',
      unitsShort: 'unități lipsă',
      days: 'zile'
    },
    topProducts: {
      title: 'Produse de top după venituri',
      sku: 'SKU',
      product: 'Produs',
      category: 'Categorie',
      warehouse: 'Depozit',
      stockStatus: 'Stare stoc',
      revenue: 'Venituri',
      unitsOrdered: 'Unități comandate',
      firstOrder: 'Prima comandă',
      inStock: 'În stoc',
      lowStock: 'Stoc redus'
    }
  },

  // Inventory
  inventory: {
    title: 'Inventar',
    description: 'Urmăriți și gestionați toate articolele din inventar',
    stockLevels: 'Niveluri de stoc',
    skus: 'SKU-uri',
    searchPlaceholder: 'Căutați după denumirea articolului...',
    clearSearch: 'Șterge căutarea',
    totalItems: 'Total articole',
    totalValue: 'Valoare totală',
    lowStockItems: 'Articole cu stoc redus',
    warehouses: 'Depozite',
    table: {
      sku: 'SKU',
      itemName: 'Denumire articol',
      name: 'Nume',
      category: 'Categorie',
      warehouse: 'Depozit',
      quantity: 'Cantitate',
      quantityOnHand: 'Cantitate disponibilă',
      reorderPoint: 'Punct de recomandă',
      unitCost: 'Cost unitar',
      unitPrice: 'Preț unitar',
      totalValue: 'Valoare totală',
      location: 'Locație',
      status: 'Stare'
    }
  },

  // Orders
  orders: {
    title: 'Comenzi',
    description: 'Vizualizați și gestionați comenzile clienților',
    allOrders: 'Toate comenzile',
    totalOrders: 'Total comenzi',
    totalRevenue: 'Venituri totale',
    avgOrderValue: 'Valoare medie comandă',
    onTimeDelivery: 'Livrare la timp',
    itemsCount: '{count} articole',
    quantity: 'Cant.',
    table: {
      orderNumber: 'Număr comandă',
      orderId: 'ID comandă',
      orderDate: 'Data comenzii',
      date: 'Data',
      customer: 'Client',
      category: 'Categorie',
      warehouse: 'Depozit',
      items: 'Articole',
      value: 'Valoare',
      totalValue: 'Valoare totală',
      status: 'Stare',
      expectedDelivery: 'Livrare estimată',
      actualDelivery: 'Livrare efectivă'
    }
  },

  // Finance/Spending
  finance: {
    title: 'Tablou de bord financiar',
    description: 'Urmăriți veniturile, costurile și performanța financiară',
    totalRevenue: 'Venituri totale',
    totalCosts: 'Costuri totale',
    netProfit: 'Profit net',
    avgOrderValue: 'Valoare medie comandă',
    fromOrders: 'Din {count} comenzi',
    costBreakdown: 'Achiziții + Operațional + Forță de muncă + Regie',
    margin: 'marjă',
    perOrderRevenue: 'Venit pe comandă',
    revenueVsCosts: {
      title: 'Venituri vs. Costuri lunare',
      revenue: 'Venituri',
      costs: 'Costuri totale'
    },
    monthlyCostFlow: {
      title: 'Fluxul lunar de costuri',
      procurement: 'Achiziții',
      operational: 'Operațional',
      labor: 'Forță de muncă',
      overhead: 'Regie'
    },
    categorySpending: {
      title: 'Cheltuieli pe categorie',
      ofTotal: 'din total'
    },
    transactions: {
      title: 'Tranzacții recente',
      id: 'ID',
      description: 'Descriere',
      vendor: 'Furnizor',
      date: 'Data',
      amount: 'Sumă'
    }
  },

  // Demand Forecast
  demand: {
    title: 'Prognoza cererii',
    description: 'Analizați tendințele și prognozele cererii',
    increasingDemand: 'Cerere în creștere',
    stableDemand: 'Cerere stabilă',
    decreasingDemand: 'Cerere în scădere',
    itemsCount: '{count} articole',
    more: 'mai multe...',
    demandForecasts: 'Prognoze ale cererii',
    table: {
      sku: 'SKU',
      itemName: 'Denumire articol',
      currentDemand: 'Cerere actuală',
      forecastedDemand: 'Cerere prognozată',
      change: 'Variație',
      trend: 'Tendință',
      period: 'Perioadă'
    }
  },

  // Filters
  filters: {
    timePeriod: 'Perioadă',
    location: 'Locație',
    category: 'Categorie',
    orderStatus: 'Stare comandă',
    all: 'Toate',
    allMonths: 'Toate lunile'
  },

  // Statuses
  status: {
    delivered: 'Livrat',
    shipped: 'Expediat',
    processing: 'În procesare',
    backordered: 'Comandă în așteptare',
    inStock: 'În stoc',
    lowStock: 'Stoc redus',
    adequate: 'Adecvat'
  },

  // Trends
  trends: {
    increasing: 'în creștere',
    stable: 'stabil',
    decreasing: 'în scădere'
  },

  // Priority
  priority: {
    high: 'Ridicată',
    medium: 'Medie',
    low: 'Scăzută'
  },

  // Categories
  categories: {
    circuitBoards: 'Plăci de circuit',
    sensors: 'Senzori',
    actuators: 'Actuatoare',
    controllers: 'Controlere',
    powerSupplies: 'Surse de alimentare'
  },

  // Spending Categories
  spendingCategories: {
    rawMaterials: 'Materii prime',
    components: 'Componente',
    equipment: 'Echipamente',
    consumables: 'Consumabile'
  },

  // Warehouses
  warehouses: {
    sanFrancisco: 'San Francisco',
    london: 'Londra',
    tokyo: 'Tokyo'
  },

  // Months
  months: {
    jan: 'Ian',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Apr',
    may: 'Mai',
    jun: 'Iun',
    jul: 'Iul',
    aug: 'Aug',
    sep: 'Sep',
    oct: 'Oct',
    nov: 'Nov',
    dec: 'Dec',
    january: 'Ianuarie',
    february: 'Februarie',
    march: 'Martie',
    april: 'Aprilie',
    june: 'Iunie',
    july: 'Iulie',
    august: 'August',
    september: 'Septembrie',
    october: 'Octombrie',
    november: 'Noiembrie',
    december: 'Decembrie'
  },

  // Profile Menu
  profile: {
    profileDetails: 'Detalii profil',
    myTasks: 'Sarcinile mele',
    logout: 'Deconectare'
  },

  // Profile Details Modal
  profileDetails: {
    title: 'Detalii profil',
    email: 'Email',
    department: 'Departament',
    location: 'Locație',
    phone: 'Telefon',
    joinDate: 'Data angajării',
    employeeId: 'ID angajat',
    close: 'Închide'
  },

  // Tasks Modal
  tasks: {
    title: 'Sarcinile mele',
    taskTitle: 'Titlul sarcinii',
    taskTitlePlaceholder: 'Introduceți titlul sarcinii...',
    priority: 'Prioritate',
    dueDate: 'Data scadentă',
    addTask: 'Adaugă sarcină',
    noTasks: 'Nu există sarcini încă. Adăugați prima sarcină mai sus!'
  },

  // Language
  language: {
    english: 'Engleză',
    japanese: 'Japoneză',
    selectLanguage: 'Selectați limba'
  },

  // Common
  common: {
    loading: 'Se încarcă...',
    error: 'Eroare',
    noData: 'Nu există date disponibile',
    viewDetails: 'Vezi detalii',
    close: 'Închide',
    save: 'Salvează',
    cancel: 'Anulează',
    search: 'Căutare',
    filter: 'Filtru',
    export: 'Exportă',
    items: 'articole'
  },

  // Product Names
  productNames: {
    'Single Layer PCB Assembly': 'Ansamblu PCB monostrat',
    'Dual Layer PCB Assembly': 'Ansamblu PCB bistrat',
    'Multi Layer PCB Assembly': 'Ansamblu PCB multistrat',
    'Temperature Sensor Module': 'Modul senzor de temperatură',
    'Humidity Sensor Module': 'Modul senzor de umiditate',
    'Pressure Sensor Module': 'Modul senzor de presiune',
    'Proximity Sensor': 'Senzor de proximitate',
    'Ultrasonic Distance Sensor': 'Senzor de distanță cu ultrasunete',
    'Micro Servo Motor': 'Micromotor servo',
    'Standard Servo Motor': 'Motor servo standard',
    'Stepper Motor NEMA 17': 'Motor pas cu pas NEMA 17',
    '8-bit Microcontroller': 'Microcontroler pe 8 biți',
    '32-bit ARM Microcontroller': 'Microcontroler ARM pe 32 de biți',
    'Digital Signal Processor': 'Procesor de semnal digital',
    '3-Axis Accelerometer': 'Accelerometru pe 3 axe',
    'Gyroscope Module': 'Modul giroscop',
    'Light Dependent Resistor': 'Rezistor fotosensibil (LDR)',
    'Coil Spring Heavy Duty': 'Arc elicoidal de mare rezistență',
    'Compression Spring': 'Arc de compresie',
    'PWM Motor Controller': 'Controler de motor PWM',
    'H-Bridge Motor Driver': 'Driver motor punte H',
    'Stepper Motor NEMA 23': 'Motor pas cu pas NEMA 23',
    'Drive Pulley': 'Fulie de antrenare',
    'LED Driver IC': 'Circuit integrat driver LED',
    '5V 10A Switching Power Supply': 'Sursă de alimentare comutată 5V 10A',
    '12V 5A Power Supply Module': 'Modul sursă de alimentare 12V 5A',
    '24V 3A Industrial Power Supply': 'Sursă de alimentare industrială 24V 3A',
    'Dual Output ±15V Power Supply': 'Sursă de alimentare cu ieșire dublă ±15V',
    '48V DC Power Supply Unit': 'Unitate sursă de alimentare DC 48V',
    'USB-C PD 100W Power Supply': 'Sursă de alimentare USB-C PD 100W',
    'Battery Backup Power Supply': 'Sursă de alimentare de rezervă cu baterie',
    'Adjustable Bench Power Supply': 'Sursă de alimentare de laborator reglabilă'
  },

  // Customer Names
  customerNames: {
    'MegaCorp Industries': 'MegaCorp Industries',
    'Elite Systems Corp': 'Elite Systems Corp',
    'Horizon Technologies': 'Horizon Technologies',
    'FastAssembly Ltd': 'FastAssembly Ltd',
    'TechSolutions Group': 'TechSolutions Group',
    'Apex Engineering': 'Apex Engineering',
    'Superior Manufacturing': 'Superior Manufacturing',
    'Cascade Manufacturing': 'Cascade Manufacturing',
    'Acme Manufacturing Corp': 'Acme Manufacturing Corp',
    'TechBuild Industries': 'TechBuild Industries',
    'Advanced Components Inc': 'Advanced Components Inc',
    'Premier Industries': 'Premier Industries',
    'Stellar Components Ltd': 'Stellar Components Ltd',
    'Dynamic Systems Ltd': 'Dynamic Systems Ltd'
  }
}
