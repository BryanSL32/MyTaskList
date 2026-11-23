import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PRIORITIES } from '../constants/theme';

export default function TaskItem({ task, onToggleDone, onDelete }) {
  const priorityStyle = PRIORITIES[task.priority] || PRIORITIES.Sedang;

  return (
    <View style={[styles.card, task.completed && styles.cardCompleted]}>
      {/* Tombol Check / Mark as Done */}
      <TouchableOpacity
        style={styles.checkArea}
        onPress={() => onToggleDone(task.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
          {task.completed && (
            <Ionicons name="checkmark" size={16} color={COLORS.background} />
          )}
        </View>

        <View style={styles.contentWrapper}>
          <Text
            style={[styles.titleText, task.completed && styles.titleCompleted]}
            numberOfLines={2}
          >
            {task.title}
          </Text>

          <View style={styles.metaRow}>
            {/* Badge Prioritas */}
            <View style={[styles.badge, { backgroundColor: priorityStyle.bgColor }]}>
              <Text style={[styles.badgeText, { color: priorityStyle.color }]}>
                {priorityStyle.label}
              </Text>
            </View>

            {/* Conditional Badge Status */}
            <View
              style={[
                styles.statusBadge,
                task.completed ? styles.statusDone : styles.statusPending,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  task.completed ? styles.statusTextDone : styles.statusTextPending,
                ]}
              >
                {task.completed ? 'Selesai' : 'Aktif'}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {/* Tombol Hapus */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task.id)}
        activeOpacity={0.7}
      >
        <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceLight,
  },
  cardCompleted: {
    opacity: 0.72,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  checkArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
  },
  contentWrapper: {
    flex: 1,
    paddingRight: 8,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusDone: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  statusPending: {
    backgroundColor: COLORS.surfaceLight,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusTextDone: {
    color: COLORS.primary,
  },
  statusTextPending: {
    color: COLORS.textSecondary,
  },
  deleteButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});