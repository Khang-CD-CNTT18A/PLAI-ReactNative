
import React from 'react';
import { View, Text, TextInput, FlatList, Button, StyleSheet } from 'react-native';
import NoteItem from '../components/NoteItem';

export default function NoteListScreen({
  notes, search, setSearch, onAdd, onDetail, onDelete
}) {
  const data = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Danh sách ghi chú</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      <Button title="+ Thêm ghi chú" onPress={onAdd} />

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onPress={() => onDetail(item)}
            onDelete={() => onDelete(item.id)}
          />
        )}
        ListEmptyComponent={<Text>Chưa có ghi chú nào.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F1F5F9' },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 15,
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },
});
