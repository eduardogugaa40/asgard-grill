const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, setDoc, doc } = require('firebase/firestore');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

// ⚠️  Suas credenciais do Firebase (mesmas do environment.ts)
const firebaseConfig = {
  apiKey: "AIzaSyA-UdjVreVrxnBshtwZgVlHztG-TPDWBVo",
  authDomain: "asgard-grill.firebaseapp.com",
  projectId: "asgard-grill",
  storageBucket: "asgard-grill.firebasestorage.app",
  messagingSenderId: "979545740511",
  appId: "1:979545740511:web:99aedcc4a36bbfb17e456a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const menuItems = [
  {
    name: "Odin's Thunder",
    category: "Hambúrgueres",
    description: "Blend 200g, queijo nórdico defumado, cebola caramelizada, molho de cerveja preta, bacon crocante",
    price: 52.90, originalPrice: 62.90,
    prepTime: "25-35 min", tag: "Mais Pedido",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    rating: 4.9, reviews: 487, available: true
  },
  {
    name: "Valkyrie Smash",
    category: "Hambúrgueres",
    description: "Duplo smash 180g cada, queijo cheddar triplo, bacon nórdico crocante, molho especial",
    price: 64.00,
    prepTime: "20-30 min", tag: "Chef's Choice",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop",
    rating: 5, reviews: 312, available: true
  },
  {
    name: "Midgard Supreme",
    category: "Hambúrgueres",
    description: "Blend especial 220g, queijo gouda, rúcula, tomate seco, aioli de alho negro",
    price: 59.90,
    prepTime: "25-30 min", tag: "Novo",
    imageUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop",
    rating: 4.8, reviews: 203, available: true
  },
  {
    name: "Loki's Fire",
    category: "Hambúrgueres",
    description: "Blend 200g, jalapeños, queijo pepper jack, molho sriracha, pickles temperados",
    price: 55.90,
    prepTime: "20-30 min", tag: "Picante",
    imageUrl: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&h=400&fit=crop",
    rating: 4.7, reviews: 158, available: true
  },
  {
    name: "Thor's Hammer",
    category: "Hambúrgueres",
    description: "Triplo smash 150g cada, queijo americano, cebola crispy, molho especial da casa",
    price: 72.90,
    prepTime: "30-40 min", tag: "Especial",
    imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop",
    rating: 4.9, reviews: 89, available: true
  },
  {
    name: "Freya Veggie",
    category: "Hambúrgueres",
    description: "Blend de grão-de-bico e quinoa, queijo vegano, alface, tomate, cebola roxa, molho de ervas",
    price: 48.90,
    prepTime: "20-25 min", tag: "Vegano",
    imageUrl: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&h=400&fit=crop",
    rating: 4.6, reviews: 124, available: true
  },
  {
    name: "Fritas Asgard",
    category: "Acompanhamentos",
    description: "Fritas crocantes com tempero nórdico e maionese de alho",
    price: 18.90,
    prepTime: "10-15 min",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
    rating: 4.8, reviews: 342, available: true
  },
  {
    name: "Onion Rings Yggdrasil",
    category: "Acompanhamentos",
    description: "Anéis de cebola empanados com tempero especial",
    price: 21.90,
    prepTime: "12-18 min",
    imageUrl: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&h=400&fit=crop",
    rating: 4.7, reviews: 201, available: true
  },
  {
    name: "Coca-Cola",
    category: "Bebidas",
    description: "Lata 350ml gelada",
    price: 7.00,
    prepTime: "2 min",
    imageUrl: "https://images.unsplash.com/photo-1581098365948-6a5a912b7a49?w=600&h=400&fit=crop",
    rating: 5, reviews: 800, available: true
  },
  {
    name: "Água Mineral 500ml",
    category: "Bebidas",
    description: "Água mineral sem gás 500ml",
    price: 4.00,
    prepTime: "2 min",
    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop",
    rating: 5, reviews: 600, available: true
  },
  {
    name: "Suco Viking Berry",
    category: "Bebidas",
    description: "Mix de frutas vermelhas, morango, framboesa e aronia",
    price: 16.00,
    prepTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=400&fit=crop",
    rating: 4.9, reviews: 145, available: true
  },
  {
    name: "Milkshake Valhalla",
    category: "Sobremesas",
    description: "Milkshake cremoso de baunilha com calda de caramelo e chantilly",
    price: 24.00,
    prepTime: "8-12 min",
    imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop",
    rating: 4.8, reviews: 267, available: true
  },
  {
    name: "Brownie Ragnarok",
    category: "Sobremesas",
    description: "Brownie quente de chocolate belga com sorvete de baunilha",
    price: 19.90,
    prepTime: "10-15 min",
    imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=400&fit=crop",
    rating: 4.9, reviews: 183, available: true
  }
];

async function seed() {
  console.log('🛡️  Iniciando seed do Asgard Grill...\n');

  // Create admin user
  try {
    const cred = await createUserWithEmailAndPassword(auth, 'admin@asgard.com', 'admin123');
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      name: 'Administrador',
      email: 'admin@asgard.com',
      phone: '(11) 99999-9999',
      cpf: '000.000.000-00',
      address: 'Rua Asgard, 123 - Valhalla',
      role: 'admin',
      createdAt: new Date()
    });
    console.log('✅ Admin criado: admin@asgard.com / admin123');
  } catch (e) {
    console.log('⚠️  Admin já existe ou erro:', e.message);
  }

  // Create test customer user
  try {
    const cred = await createUserWithEmailAndPassword(auth, 'cliente@asgard.com', 'cliente123');
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      name: 'Cliente Teste',
      email: 'cliente@asgard.com',
      phone: '(11) 98888-8888',
      cpf: '111.111.111-11',
      address: 'Rua Exemplo, 123 - São Paulo',
      role: 'customer',
      createdAt: new Date()
    });
    console.log('✅ Cliente teste criado: cliente@asgard.com / cliente123');
  } catch (e) {
    console.log('⚠️  Cliente teste já existe ou erro:', e.message);
  }

  // Create test motoboy user
  try {
    const cred = await createUserWithEmailAndPassword(auth, 'motoboy@asgard.com', 'motoboy123');
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      name: 'Motoboy Teste',
      email: 'motoboy@asgard.com',
      phone: '(11) 97777-7777',
      cpf: '222.222.222-22',
      address: 'Rua das Entregas, 456 - São Paulo',
      role: 'motoboy',
      createdAt: new Date()
    });
    console.log('✅ Motoboy teste criado: motoboy@asgard.com / motoboy123');
  } catch (e) {
    console.log('⚠️  Motoboy teste já existe ou erro:', e.message);
  }

  // Seed menu items
  for (const item of menuItems) {
    try {
      await addDoc(collection(db, 'menu'), { ...item, createdAt: new Date() });
      console.log(`✅ Item adicionado: ${item.name}`);
    } catch (e) {
      console.error(`❌ Erro ao adicionar ${item.name}:`, e.message);
    }
  }

  console.log('\n🎉 Seed concluído! O cardápio está pronto.');
  process.exit(0);
}

seed().catch(console.error);
