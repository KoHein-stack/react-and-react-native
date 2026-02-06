import { FlatList, StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import name from './names.json';
export interface User {

    "id": string,
    "name": string,
    "age": number | null,
    "gender": string,
    "phone": string,
    "email": string,
    "avatar": string,
    "country": string
}

const Name_list = () => {
    const users: User[] = name as any;

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>

                        <View>
                            <Text style={styles.name}>
                                {item.name}
                            </Text>
                            <Text style={styles.email}>{item.email}</Text>
                            <Text style={styles.phone}>{item.phone}</Text>
                            <Text style={styles.phone}>{item.country}</Text>
                        </View>
                        <Image
                            source={{ uri: item.avatar }}
                            style={styles.avatar}
                        />
                    </View>
                )}
            />
        </View>
    )
}

export default Name_list

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        flexDirection: 'row',
        padding: 12,
        marginBottom: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        alignItems: 'center',
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginLeft: 'auto' ,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
    },
    email: {
        fontSize: 14,
        color: '#555',
    },
    phone: {
        fontSize: 13,
        color: '#777',
    },
});