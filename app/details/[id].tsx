import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ItemDetails {
  [key: string]: {
    title: string;
    description: string;
    details: string;
    icon: string;
  };
}

const itemDetailsMap: ItemDetails = {
  'item-01': {
    title: 'Explorar',
    description: 'Descubra novos conteúdos e oportunidades',
    details:
      'Aqui você pode explorar uma variedade de conteúdos interessantes, aprender novas habilidades e se manter atualizado com as últimas novidades.',
    icon: '🔍',
  },
  'item-02': {
    title: 'Meu Perfil',
    description: 'Acesse e gerencie suas informações pessoais',
    details:
      'Visualize e edite seus dados pessoais, configure suas preferências de privacidade e controle suas informações na plataforma.',
    icon: '👤',
  },
  'item-03': {
    title: 'Configurações',
    description: 'Ajuste suas preferências de aplicativo',
    details:
      'Personalize a experiência do aplicativo com várias opções de configuração, incluindo tema, idioma e notificações.',
    icon: '⚙️',
  },
  'button-primary': {
    title: 'Começar',
    description: 'Inicie sua jornada',
    details: 'Bem-vindo! Clique em "Começar" para iniciar uma experiência incrível com nosso aplicativo.',
    icon: '🚀',
  },
  'button-secondary': {
    title: 'Saiba Mais',
    description: 'Descubra mais informações',
    details:
      'Aqui você encontrará informações detalhadas sobre como aproveitar ao máximo os recursos disponíveis.',
    icon: '📚',
  },
};

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const itemData = itemDetailsMap[id || 'unknown'] || {
    title: 'Item Não Encontrado',
    description: 'O item solicitado não foi encontrado',
    details: `Desculpe, não conseguimos encontrar detalhes para o ID: "${id}"`,
    icon: '❌',
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ThemedText style={styles.backButtonText}>← Voltar</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Icon and Title */}
        <View style={styles.iconContainer}>
          <ThemedText style={styles.icon}>{itemData.icon}</ThemedText>
        </View>

        {/* Main Content */}
        <View style={styles.contentContainer}>
          <ThemedText style={styles.title}>{itemData.title}</ThemedText>
          <ThemedText style={styles.description}>{itemData.description}</ThemedText>

          {/* ID Display */}
          <View
            style={[
              styles.idBox,
              {
                backgroundColor: isDark ? '#2a2a2a' : '#f5f5f5',
                borderColor: isDark ? '#3a3a3a' : '#e0e0e0',
              },
            ]}
          >
            <ThemedText style={styles.idLabel}>ID do Item:</ThemedText>
            <ThemedText style={styles.idValue}>{id}</ThemedText>
          </View>

          {/* Details */}
          <View style={styles.detailsSection}>
            <ThemedText style={styles.detailsTitle}>Detalhes</ThemedText>
            <ThemedText style={styles.detailsText}>{itemData.details}</ThemedText>
          </View>

          {/* Additional Info */}
          <View
            style={[
              styles.infoBox,
              {
                backgroundColor: isDark ? 'rgba(0, 122, 255, 0.1)' : 'rgba(0, 122, 255, 0.05)',
              },
            ]}
          >
            <ThemedText style={styles.infoTitle}>ℹ️ Informação</ThemedText>
            <ThemedText style={styles.infoText}>
              Esta tela recebe o parâmetro dinâmico "{id}" através da rota app/details/[id].tsx
            </ThemedText>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            console.log(`Ação executada para: ${id}`);
          }}
        >
          <ThemedText style={styles.actionButtonText}>Executar Ação</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  iconContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  icon: {
    fontSize: 72,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 24,
  },
  idBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  idLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
    fontWeight: '600',
  },
  idValue: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Courier New',
  },
  detailsSection: {
    marginBottom: 24,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  detailsText: {
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.8,
  },
  infoBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#007AFF',
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.7,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 12,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
