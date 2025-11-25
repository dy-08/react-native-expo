import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    FlatList,
    TextInput,
    TouchableOpacity,
    Pressable,
    Image,
    ActivityIndicator,
    KeyboardAvoidingView,
} from 'react-native';
import uuid from 'react-native-uuid';
import { useState, useEffect } from 'react';

export default function App() {
    const arrayValues = [
        {
            id: uuid.v4(),
            title: 'Flex 공부',
            subTitle: 'basis, grow, shrink',
        },
        {
            id: uuid.v4(),
            title: '자바스크립트 공부',
            subTitle: '문법',
        },
        {
            id: uuid.v4(),
            title: '리엑트 공부',
            subTitle: '상태관리, 훅',
        },
        {
            id: uuid.v4(),
            title: '네이티브 공부',
            subTitle: '기본 문법',
        },
        {
            id: uuid.v4(),
            title: '애플',
            subTitle: 'ios',
        },
    ];

    const [text, setText] = useState('');
    const [count, setCount] = useState(0);

    const handlePress = () => alert('Long Pressed!');

    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => setLoading(false), 2000);
    }, []);

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size='large' color='tomato' />
                <Text>로딩 스피너(loading spinner)</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView style={styles.container}>
            {/* KeyboardAvoidingView: ios만 별도적용해야됨 */}
            <Text>로딩 완료</Text>
            <TextInput value={text} onChangeText={setText} style={styles.input} />
            <Text>확인: {text}</Text>
            {loading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size='small' color='crimson' />
                    <Text>불러오는 중</Text>
                </View>
            )}
        </KeyboardAvoidingView>
    );
    return (
        <View style={styles.container}>
            {/* options */}
            {/* <ScrollView
                style={styles.scroll}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ padding: 20 }}
            >
                <View style={{ width: 80, height: 80, backgroundColor: '#00003a', borderRadius: 100 }} />
                <Text style={styles.main}>안녕</Text>
                <Text style={styles.sub}>리엑트 네이티브</Text>
                <Text style={{ color: 'crimson' }}>강제{'\n'}개행</Text>
                <Text style={styles.long}>{'내용 '.repeat(200)}</Text>
                {[...Array(10)].map((_, index) => (
                    <View
                        key={uuid.v4()}
                        style={{
                            padding: 20,
                            margin: 10,
                            width: 150,
                            height: 100,
                            borderRadius: 16,
                            backgroundColor: 'crimson',
                        }}
                    >
                        <Text>카드 {uuid.v4()}</Text>
                    </View>
                ))}
            </ScrollView> */}

            {/* Flat List - 단태그이면서 속성 3가지 맵과유사함 (App 개발 전용) */}
            {/* options: data={ arrayValues }, renderItem={ ( {item, index} )=>( ) }, keyExtractor={ item => value.id } */}
            {/* item대신 value를 사용했으나 에러 */}
            {/* {
                <FlatList
                    data={arrayValues}
                    renderItem={({ item, index }) => (
                        <View style={{ padding: 15, backgroundColor: 'lightgreen', marginBottom: 20 }}>
                            <Text style={styles.long}>{item.title}</Text>
                            <Text>{item.subTitle}</Text>
                        </View>
                    )}
                    keyExtractor={(value) => value.id}
                />
            } */}

            {/* textInput = input */}
            {/* <TextInput value={text} style={styles.input} onChangeText={setText} placeholder='placehold❌ label⭕' />
            <Text>
                {text}, {text.toUpperCase()}, {text.length}
            </Text>
            <Text>{text.toUpperCase()}</Text>
            <Text>{text.length}</Text> */}

            {/* TouchableOpacity = button, onclick처럼 onpress기능을 지원*/}
            {/* 터치할 때 색상이 살짝 흐려지는게 특징인 버튼 */}
            {/* onPress: 일반버튼 실행, onLongPress: 길게눌렀을 때 실행, onPressIn: 터치를 시작하는 순간 실행, onPressOut: 손을 때는 순간 실행 */}
            {/* <Text>{count}</Text>
            <TouchableOpacity style={styles.btn} onPress={() => setCount((prev) => prev + 1)}>
                <Text>증가</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => setCount((prev) => prev - 1)}>
                <Text>감소</Text>
            </TouchableOpacity> */}

            {/* Pressable */}
            {/* 터치할때 버튼색상을 바꿀 수 있음 */}
            {/* pressed: 버튼이 눌러졌는지 알 수 있는 파람 */}
            {/* <Pressable
                style={{
                    padding: 20,
                    backgroundColor: 'orange',
                    flexBasis: 'auto',
                    flexGrow: 1,
                    flexShrink: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
                onLongPress={handlePress}
            >
                <Text>onLongPress Event</Text>
            </Pressable>
            <Pressable
                style={({ pressed }) => ({
                    padding: 10,
                    borderRadius: 8,
                    backgroundColor: pressed ? 'yellow' : 'red',
                    alignItems: 'center',
                    fontWeight: 'bold',
                })}
                onLongPress={() => alert('Long Pressed!')}
            >
                <Text>onLongPress Event</Text>
            </Pressable> */}
            <Image source={{ uri: 'https://picsum.photos/200' }} style={{ width: 200, height: 200 }}></Image>
            {/* ActivityIndicator: options(1. size: 'large', 'small' {50}:Android만 숫자로 크기조절가능 2.color= 'blue') */}
            {/* <ActivityIndicator size='large' color='tomato' />
            <Text>로딩 스피너(loading spinner)</Text> */}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        padding: 20,
        marginTop: 40,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    main: {
        fontSize: 20,
        color: 'tomato',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    sub: {
        fontSize: 10,
        color: 'lightpink',
    },
    scroll: {
        padding: 20,
    },
    long: {
        fontSize: 20,
    },
    input: {
        color: '#222',
        margin: 0,
        padding: 10,
        borderWidth: 1,
        width: '50%',
        marginBottom: 20,
    },
    btn: {
        padding: 20,
        backgroundColor: 'lightgreen',
        width: 20,
        height: 20,
        color: 'white',
    },
    input: {
        borderWidth: 1,
        padding: 8,
        borderRadius: 8,
    },
});
