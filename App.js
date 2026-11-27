import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const hobbies = [
  'เขียนโปรแกรมและพัฒนาเว็บไซต์',
  'เล่นและติดตามกีฬาวอลเลย์บอล',
  'เล่นเกม Roblox และ Minecraft',
];

export default function App() {
  const handleGreeting = () => {
    Alert.alert(
      'ยินดีที่ได้รู้จัก',
      'สวัสดีครับ! ผมชื่อ ฐิติพงศ์ ศุภบัณฑิต ครับ',
      [{ text: 'เยี่ยมเลย', style: 'default' }]
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowMark} />
          <Text style={styles.eyebrow}>PERSONAL PROFILE</Text>
          <Text style={styles.edition}>NO. 01</Text>
        </View>

        <Text style={styles.pageTitle}>แนะนำตัว</Text>
        <Text style={styles.pageSubtitle}>ยินดีที่ได้รู้จักครับ</Text>

        <View style={styles.card}>
          <View style={styles.profile}>
            <View style={styles.imageFrame}>
              <Image
                source={require('./assets/สกรีนช็อต 2026-11-27 144151.png')}
                style={styles.profileImage}
                accessibilityLabel="รูปโปรไฟล์ของฐิติพงศ์"
              />
            </View>
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>STUDENT</Text>
            </View>
            <Text style={styles.fullName}>ฐิติพงศ์ ศุภบัณฑิต</Text>
            <Text style={styles.nickname}>ชื่อเล่น: ยังไม่ได้ระบุ</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>ระดับชั้น</Text>
              <Text style={styles.detailValue}>ปวช. 2</Text>
            </View>
            <View style={styles.detailSeparator} />
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>แผนก</Text>
              <Text style={styles.detailValue}>เทคโนโลยีสารสนเทศ</Text>
            </View>
          </View>

          <View style={styles.hobbiesSection}>
            <Text style={styles.sectionTitle}>สิ่งที่ชอบ</Text>
            {hobbies.map((hobby, index) => (
              <View style={styles.hobbyRow} key={hobby}>
                <Text style={styles.hobbyNumber}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleGreeting}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="ทักทายฐิติพงศ์"
          >
            <Text style={styles.buttonText}>ทักทาย</Text>
            <Text style={styles.buttonArrow}>→</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>ขอบคุณที่แวะมาทำความรู้จักกันครับ</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0A1220',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  eyebrowMark: {
    width: 18,
    height: 2,
    backgroundColor: '#D5A75B',
    marginRight: 9,
  },
  eyebrow: {
    color: '#D5A75B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  edition: {
    color: '#738098',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginLeft: 'auto',
  },
  pageTitle: {
    color: '#F4F2ED',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  pageSubtitle: {
    color: '#8E9AAF',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#121D2E',
    borderWidth: 1,
    borderColor: '#26344A',
    borderRadius: 24,
    padding: 22,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 8,
  },
  profile: {
    alignItems: 'center',
  },
  imageFrame: {
    width: 142,
    height: 142,
    padding: 4,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D5A75B',
    backgroundColor: '#1C2A3D',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 17,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A2B35',
    borderWidth: 1,
    borderColor: '#2D4A48',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#73B89A',
    marginRight: 6,
  },
  onlineText: {
    color: '#A8D0BA',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  fullName: {
    color: '#F4F2ED',
    fontSize: 23,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 12,
  },
  nickname: {
    color: '#99A5B8',
    fontSize: 13,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#29364A',
    marginVertical: 20,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0E1828',
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 15,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: '#7F8CA1',
    fontSize: 11,
    marginBottom: 4,
  },
  detailValue: {
    color: '#E8EAF0',
    fontSize: 14,
    fontWeight: '600',
  },
  detailSeparator: {
    width: 1,
    height: 32,
    backgroundColor: '#29364A',
    marginHorizontal: 13,
  },
  hobbiesSection: {
    marginTop: 22,
  },
  sectionTitle: {
    color: '#D5A75B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  hobbyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },
  hobbyNumber: {
    width: 31,
    color: '#718098',
    fontSize: 11,
    fontWeight: '700',
  },
  hobbyText: {
    flex: 1,
    color: '#D7DCE5',
    fontSize: 13,
    lineHeight: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D5A75B',
    minHeight: 50,
    borderRadius: 13,
    marginTop: 20,
  },
  buttonText: {
    color: '#111A28',
    fontSize: 15,
    fontWeight: '800',
  },
  buttonArrow: {
    color: '#111A28',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 9,
    marginTop: -2,
  },
  footer: {
    color: '#718098',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 16,
  },
});
