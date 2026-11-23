import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PRIORITIES } from '../constants/theme';

const PRIORITY_KEYS = Object.keys(PRIORITIES);

export default function TaskForm({
  taskText,
  onChangeText,
  selectedPriority,
  onSelectPriority,
  errorMessage,
  onAddTask,
}) {
  return (
    <View style={styles.container}>
      {/* Pesan Error Validasi */}
      {errorMessage ? (
        <View style={styles.errorBanner}>
          <Ionicons name="alert-circle" size={16} color={COLORS.danger} />
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      ) : null}

      {/* Pemilih Prioritas */}
      <View style={styles.priorityRow}>
        <Text style={styles.priorityLabel}>Prioritas:</Text>
        <View style={styles.priorityOptions}>
          {PRIORITY_KEYS.map((key) => {
            const item = PRIORITIES[key];
            const isSelected = selectedPriority === key;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.priorityChip,
                  isSelected && {
                    backgroundColor: item.bgColor,
                    borderColor: item.color,
                  },
                ]}
                onPress={() => onSelectPriority(key)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.priorityChipText,
                    isSelected && { color: item.color, fontWeight: '700' },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Input Text & Tombol Tambah */}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, errorMessage ? styles.inputError : null]}
          placeholder="Tulis tugas baru di sini..."
          placeholderTextColor={COLORS.textMuted}
          value={taskText}
          onChangeText={onChangeText}
          returnKeyType="done"
          onSubmitEditing={onAddTask}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={onAddTask}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={26} color={COLORS.background} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceLight,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
    gap: 6,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '600',
  },
  priorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  priorityLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  priorityOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
    backgroundColor: COLORS.background,
  },
  priorityChipText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.background,
    color: COLORS.textPrimary,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});