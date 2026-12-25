
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function NoteDetailScreen({ note, onBack, onEdit }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Chi tiết ghi chú</Text>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content}>{note.content}</Text>

      <Button title="Chỉnh sửa" onPress={onEdit} />
      <Button title="Quay lại" onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F1F5F9' },
  heading: { fontSize: 23, fontWeight: 'bold', color: '#2563EB' },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 25 },
  content: { fontSize: 17, marginVertical: 20 },
});
