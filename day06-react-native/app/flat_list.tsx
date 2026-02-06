import { FlatList, StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native'
import React, { use, useEffect, useState } from 'react'
export interface User {
    gender: string;
    email: string;
    phone: string;
    cell: string;
    nat: string;

    name: Name;
    location: Location;
    login: Login;
    dob: Dob;
    registered: Registered;
    id: Id;
    picture: Picture;
}
export interface Name {
    title: string;
    first: string;
    last: string;
}

export interface Location {
    street: Street;
    city: string;
    state: string;
    country: string;
    postcode: string | number;
    coordinates: Coordinates;
    timezone: Timezone;
}

export interface Street {
    number: number;
    name: string;
}

export interface Coordinates {
    latitude: string;
    longitude: string;
}

export interface Timezone {
    offset: string;
    description: string;
}

export interface Login {
    uuid: string;
    username: string;
    password: string;
    salt: string;
    md5: string;
    sha1: string;
    sha256: string;
}

export interface Dob {
    date: string;
    age: number;
}

export interface Registered {
    date: string;
    age: number;
}

export interface Id {
    name: string;
    value: string | null;
}

export interface Picture {
    large: string;
    medium: string;
    thumbnail: string;
}

const flat_list = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    useEffect(() => {
        // Fetch data or perform any setup here
        fetch('https://randomuser.me/api/?results=3000')
            .then(response => response.json())
            .then(data => {
                setUsers(data.results as User[]);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            }
            );
    }, []);
    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item.login.uuid}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image
                            source={{ uri: item.picture.medium }}
                            style={styles.avatar}
                        />
                        <View>
                            <Text style={styles.name}>
                                {item.name.first} {item.name.last}
                            </Text>
                            <Text style={styles.email}>{item.email}</Text>
                            <Text style={styles.phone}>{item.phone}</Text>
                        </View>
                        <View style={{ marginLeft: 'auto' }}>
                            <Text style={styles.name}>{item.nat}</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    )
}

export default flat_list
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
        marginRight: 12,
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