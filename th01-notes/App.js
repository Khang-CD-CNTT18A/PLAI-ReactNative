
import React, { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';

import NoteListScreen from './src/screens/NoteListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([
    { id: '1', title: 'Học React Native', content: 'Tìm hiểu các component.' },
    { id: '2', title: 'Công việc hôm nay', content: 'Hoàn thành bài thực hành.' },
  ]);

  const [screen, setScreen] = useState('list');
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');

  const addNote = () => {
    setTitle('');
    setContent('');
    setEditId(null);
    setScreen('form');
  };

  const editNote = () => {
    setTitle(selected.title);
    setContent(selected.content);
    setEditId(selected.id);
    setScreen('form');
  };

  const saveNote = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    if (editId) {
      setNotes(notes.map(n =>
        n.id === editId ? { ...n, title, content } : n
      ));
    } else {
      setNotes([
        ...notes,
        { id: Date.now().toString(), title, content }
      ]);
    }

    setScreen('list');
  };

  const deleteNote = (id) => {
    Alert.alert('Xác nhận', 'Bạn muốn xóa ghi chú này?', [
      { text: 'Hủy' },
      {
        text: 'Xóa',
        onPress: () => setNotes(notes.filter(n => n.id !== id)),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MY NOTES</Text>
        <Text style={styles.headerName}>Lâm Minh Khang · Sinh viên</Text>
      </View>

      {screen === 'list' && (
        <NoteListScreen
          notes={notes}
          search={search}
          setSearch={setSearch}
          onAdd={addNote}
          onDetail={(note) => {
            setSelected(note);
            setScreen('detail');
          }}
          onDelete={deleteNote}
        />
      )}

      {screen === 'detail' && selected && (
        <NoteDetailScreen
          note={selected}
          onBack={() => setScreen('list')}
          onEdit={editNote}
        />
      )}

      {screen === 'form' && (
        <NoteFormScreen
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
          onSave={saveNote}
          onCancel={() => setScreen('list')}
          editing={!!editId}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  header: {
    backgroundColor: '#2563EB',
    padding: 20,
    paddingTop: 45,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: 'white',
  },
  headerName: { color: 'white', marginTop: 5 },
});
