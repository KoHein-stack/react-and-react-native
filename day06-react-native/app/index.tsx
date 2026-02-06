import { Image } from 'expo-image';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Text } from 'react-native';
import React, { useState } from 'react';
import { Button } from '@react-navigation/elements';

interface User {
  name: string;
  age: number;
  position: string;
}
export default function HomeScreen() {
  const [user, setUser] = useState<User>({ name: 'Guest', age: 23, position: 'Developer' });
  const [inputName, setInputName] = useState('');
  const [inputAge, setInputAge] = useState('');
  const [inputPosition, setInputPosition] = useState('');
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View style={[styles.titleContainer]}>
        <Text>Welcome, {user.name}</Text>
        <Text>Age: {user.age}</Text>
        <Text>Position: {user.position}</Text>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 20, justifyContent: 'center', width: '60%' }}>
        <View style={{ marginRight: 10 }}>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={inputName}           // use inputName
            onChangeText={setInputName} // update inputName
          /><TextInput keyboardType='numeric'
            style={styles.input}
            placeholder="Age"
            value={inputAge.toString()}           // use inputAge
            onChangeText={setInputAge} // update inputAge
          />
          <TextInput
            style={styles.input}
            placeholder="Position"
            value={inputPosition}           // use inputPosition
            onChangeText={setInputPosition} // update inputPosition
          />
          <Pressable
            style={{ marginTop: 10, backgroundColor: '#30a2f9', padding: 10, borderRadius: 8, alignItems: 'center' }}
            onPress={() => setUser({ ...user, name: inputName, age: parseInt(inputAge) || 0, position: inputPosition })}
          >
            <Text style={{ color: '#fff' }}>Change Profile</Text>
          </Pressable>

          <Link href="/modal" style={{ marginTop: 20, backgroundColor: '#30a2f9', padding: 10, borderRadius: 8, alignItems: 'center', color:'#fff', textAlign: 'center' }}> Go to Modal Screen</Link>
          <Link href="/flat_list" style={{ marginTop: 20, backgroundColor: '#52f930', padding: 10, borderRadius: 8, alignItems: 'center', color:'#fff', textAlign: 'center' }}> Go to Flat List Screen</Link>
          <Link href="/name_list" style={{ marginTop: 20, backgroundColor: '#d62cd6', padding: 10, borderRadius: 8, alignItems: 'center', color:'#fff', textAlign: 'center' }}> Go to Name List Screen</Link>

        </View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'center',
    backgroundColor: '#30a2f9',
    padding: 16,
    borderRadius: 8,
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  input: {
    height: 50,
    width: 350,
    marginBottom: 10,
    borderColor: '#e1e1e1',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
