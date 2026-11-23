import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const FILTER_OPTIONS = ['Semua', 'Aktif', 'Selesai'];

export default function FilterBar({ currentFilter, onSelectFilter, counts }) {
  return (
    <View style={styles.container}>
      {FILTER_OPTIONS.map((filter) => {
        const isActive = currentFilter === filter;
        return (
          <TouchableOpacity
            key={filter}
            style={[styles.tabButton, isActive && styles.tabButtonActive]}
            onPress={() => onSelectFilter(filter)}
            activeOpacity={0.75}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
              {filter} ({counts[filter]})
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  tabButtonActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.background,
    fontWeight: '700',
  },
});