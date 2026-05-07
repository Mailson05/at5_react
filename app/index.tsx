import { StyleSheet, View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

interface MenuItem {
  id: string;
  label: string;
  description: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'item-01',
    label: 'Explorar',
    description: 'Descubra novos conteúdos',
  },
  {
    id: 'item-02',
    label: 'Meu Perfil',
    description: 'Acesse suas informações',
  },
  {
    id: 'item-03',
    label: 'Configurações',
    description: 'Ajuste suas preferências',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handlePressItem = (id: string) => {
    console.log(`Item pressionado: ${id}`);
    router.push(`/details/${id}`);
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <TouchableOpacity
      style={[
        styles.menuItem,
        {
          backgroundColor: isDark ? '#2a2a2a' : '#f5f5f5',
        },
      ]}
      onPress={() => handlePressItem(item.id)}
      activeOpacity={0.7}
    >
      <ThemedText style={styles.menuLabel}>{item.label}</ThemedText>
      <ThemedText style={styles.menuDescription}>{item.description}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Bem-vindo!</ThemedText>
        <ThemedText style={styles.subtitle}>Selecione uma opção abaixo</ThemedText>
      </View>

      <FlatList
        data={menuItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        style={styles.listContainer}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => handlePressItem('button-primary')}
        >
          <Text style={styles.buttonText}>Começar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => handlePressItem('button-secondary')}
        >
          <ThemedText style={styles.secondaryButtonText}>Saiba Mais</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  listContainer: {
    marginBottom: 20,
  },
  menuItem: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 14,
    opacity: 0.6,
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
});

