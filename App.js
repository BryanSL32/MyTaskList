import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from './src/constants/theme';
import FilterBar from './src/components/FilterBar';
import TaskItem from './src/components/TaskItem';
import TaskForm from './src/components/TaskForm';

export default function App() {
  // State Management (P04)
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState('Sedang');
  const [filter, setFilter] = useState('Semua');
  const [errorMsg, setErrorMsg] = useState('');

  // Validasi & Create Task (P05 & P06)
  const handleAddTask = () => {
    const trimmed = taskInput.trim();
    if (!trimmed) {
      setErrorMsg('Nama tugas tidak boleh kosong! Silakan isi terlebih dahulu.');
      Alert.alert('Input Kosong', 'Masukkan nama tugas sebelum menambahkan.');
      return;
    }

    if (trimmed.length < 3) {
      setErrorMsg('Nama tugas minimal 3 karakter.');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: trimmed,
      priority: priority,
      completed: false,
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setTaskInput('');
    setErrorMsg('');
  };

  // Update: Toggle Mark as Done (Bonus)
  const handleToggleDone = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Delete Task (P06)
  const handleDeleteTask = (id) => {
    Alert.alert('Hapus Tugas', 'Yakin ingin menghapus tugas ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () =>
          setTasks((prevTasks) => prevTasks.filter((item) => item.id !== id)),
      },
    ]);
  };

  // Handler ketik input agar pesan error otomatis hilang
  const handleTextChange = (text) => {
    setTaskInput(text);
    if (errorMsg) setErrorMsg('');
  };

  // Perhitungan Statistik & Filter
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = totalCount - completedCount;

  const filteredTasks = tasks.filter((item) => {
    if (filter === 'Aktif') return !item.completed;
    if (filter === 'Selesai') return item.completed;
    return true;
  });

  // Komponen Empty State untuk FlatList (P06)
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="clipboard-outline" size={56} color={COLORS.textMuted} />
      <Text style={styles.emptyTitle}>
        {filter === 'Semua'
          ? 'Belum Ada Tugas'
          : `Tidak Ada Tugas "${filter}"`}
      </Text>
      <Text style={styles.emptySubtitle}>
        {filter === 'Semua'
          ? 'Tambahkan tugas pertamamu lewat kolom input di bawah.'
          : 'Coba ganti tab filter di atas untuk melihat daftar tugas lainnya.'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <KeyboardAvoidingView
        style={styles.keyboardWrapper}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header & Progress Counter */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appTitle}>MyTaskList</Text>
            <Text style={styles.appSubtitle}>Kelola target harianmu</Text>
          </View>

          <View style={styles.counterBadge}>
            <Text style={styles.counterText}>
              {completedCount} selesai dari {totalCount} total
            </Text>
          </View>
        </View>

        {/* Main Content Area */}
        <View style={styles.mainContent}>
          {/* Filter Tabs */}
          <FilterBar
            currentFilter={filter}
            onSelectFilter={setFilter}
            counts={{
              Semua: totalCount,
              Aktif: activeCount,
              Selesai: completedCount,
            }}
          />

          {/* Dynamic List dengan FlatList (P06) */}
          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggleDone={handleToggleDone}
                onDelete={handleDeleteTask}
              />
            )}
            ListEmptyComponent={renderEmptyComponent}
            contentContainerStyle={
              filteredTasks.length === 0 ? styles.emptyListContent : styles.listContent
            }
            showsVerticalScrollIndicator={false}
          />
        </View>

        {/* Form Input & Validasi (P05) */}
        <TaskForm
          taskText={taskInput}
          onChangeText={handleTextChange}
          selectedPriority={priority}
          onSelectPriority={setPriority}
          errorMessage={errorMsg}
          onAddTask={handleAddTask}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  keyboardWrapper: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  appSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  counterBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  counterText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 14,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
});