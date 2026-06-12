import React, { useState } from 'react';
import { View, Image, FlatList, Text, TouchableOpacity, Alert } from 'react-native';

import { Button } from "@/components/Button";
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { ShoppingItem } from '@/components/ShoppingItem';

import { FilterStatus } from '@/types/FilterStatus';
import { styles } from './styles';

type ItemProps = {
  id: string;
  name: string;
  status: FilterStatus;
}

export function Home() {
  const [items, setItems] = useState<ItemProps[]>([]);
  const [itemName, setItemName] = useState('');

  // Função para adicionar o item na lista
  function handleAddItem() {
    if (!itemName.trim()) {
      return Alert.alert("Aviso", "Digite o nome do item para adicionar.");
    }

    const newItem: ItemProps = {
      id: String(Date.now()), // Gera um ID único simples
      name: itemName,
      status: FilterStatus.PENDING // Todo item começa como Pendente
    };

    setItems(prevState => [...prevState, newItem]);
    setItemName(''); // Limpa o campo de texto
  }

  // Função para deletar um item específico
  function handleDeleteItem(id: string) {
    setItems(prevState => prevState.filter(item => item.id !== id));
  }

  // Função para limpar toda a lista
  function handleClearAll() {
    setItems([]);
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/logo.png")}
        style={styles.logo}
      />

      <View style={styles.form}>
        <Input 
          placeholder='O que você precisa' 
          value={itemName}
          onChangeText={setItemName}
        />

        <Button 
          title="Adicionar"
          activeOpacity={0.2} 
          onPress={handleAddItem} 
        />
      </View>

      <View style={styles.content}>
        {/* Cabeçalho dos filtros com o botão Limpar */}
        <View style={styles.headerFilters}>
          <View style={styles.filtersGroup}>
            <Filter status={FilterStatus.PENDING} isActive />
            <Filter status={FilterStatus.DONE} isActive={false} />
          </View>
          
          <TouchableOpacity onPress={handleClearAll} activeOpacity={0.6}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {/* Listagem dinâmica com FlatList */}
        <FlatList 
          data={items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ShoppingItem 
              name={item.name} 
              status={item.status} 
              onDelete={() => handleDeleteItem(item.id)}
            />
          )}
          style={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}