import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { StatusIcon } from '../StatusIcon';
import { FilterStatus } from '@/types/FilterStatus';
import { Trash2 } from 'lucide-react-native';
import { styles } from './styles';

type Props = {
  name: string;
  status: FilterStatus;
  onDelete: () => void;
}

export function ShoppingItem({ name, status, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.contentLeft}>
        <StatusIcon status={status} />
        <Text style={[
          styles.text,
          status === FilterStatus.DONE && styles.textDone
        ]}>
          {name}
        </Text>
      </View>

      <TouchableOpacity onPress={onDelete} activeOpacity={0.6}>
        <Trash2 size={20} color="#94A3B8" />
      </TouchableOpacity>
    </View>
  );
}