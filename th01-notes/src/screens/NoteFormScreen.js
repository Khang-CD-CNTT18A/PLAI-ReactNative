
import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function NoteFormScreen({
  title, setTitle, content, setContent, onSave, onCancel, editing
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {editing ? 'Sửa ghi chú' : 'Thêm ghi chú'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tiêu đề"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.contentInput]}
        placeholder="Nhập nội dung"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Button title="Lưu ghi chú" onPress={onSave} />
      <Button title="Hủy" onPress={onCancel} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F1F5F9' },
  heading: { fontSize: 23, fontWeight: 'bold', color: '#2563EB', marginBottom: 20 },
  input: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 8,
    marginBottom: 15,
  },
  contentInput: { height: 120, textAlignVertical: 'top' },
});
