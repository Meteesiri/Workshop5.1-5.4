import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import "./global.css";


import Checkbox from "../components/Checkbox";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";
import GenderSelector from "../components/GenderSelector";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  address: string;
  acceptTerms: boolean;
  gender: string;
  dateOfBirth: Date | null;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export default function Index() {

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    acceptTerms: false,
    gender: "",
    dateOfBirth: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const validateField = (name: string, value: any): string | undefined => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "กรุณากรอกชื่อ-นามสกุล";
        return undefined;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) return "กรุณากรอกอีเมล";
        if (!emailRegex.test(value)) return "รูปแบบอีเมลไม่ถูกต้อง";
        return undefined;
      case "phone":
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) return "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก";
        return undefined;
      case "password":
        if (!value || value.length < 6) return "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
        return undefined;
      case "confirmPassword":
        if (value !== formData.password) return "รหัสผ่านไม่ตรงกัน";
        return undefined;
      case "address":
        if (!value.trim()) return "กรุณากรอกที่อยู่";
        if (value.trim().length < 10) return "ที่อยู่ต้องมีอย่างน้อย 10 ตัวอักษร";
        return undefined;
      case "gender":
        if (!value) return "กรุณาเลือกเพศ";
        return undefined;
      case "dateOfBirth":
        if (!value) return "กรุณาระบุวันเกิด";
 
        const today = new Date();
        const birthDate = new Date(value);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age < 13) return "คุณต้องมีอายุ 13 ปีขึ้นไป";
        return undefined;
      case "acceptTerms":
        if (!value) return "กรุณายอมรับข้อกำหนดและเงื่อนไข";
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (name: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleReset = () => {
     setFormData({
        fullName: "", email: "", phone: "", password: "", confirmPassword: "",
        address: "", acceptTerms: false, gender: "", dateOfBirth: null,
     });
     setErrors({});
     setTouched({});
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    let isValid = true;
    const newErrors: FormErrors = {};
    const newTouched: { [key: string]: boolean } = {};

    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
      newTouched[key] = true;
    });

    setErrors(newErrors);
    setTouched(newTouched);

    if (isValid) {
      Alert.alert("สำเร็จ", `ลงทะเบียนเรียบร้อย\nชื่อ: ${formData.fullName}`);
    } else {
      Alert.alert("ข้อมูลไม่ถูกต้อง", "กรุณาตรวจสอบข้อมูลและลองใหม่อีกครั้ง");
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0:20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
            className="flex-1 bg-gra-50" 
            keyboardShouldPersistTaps="handled"
        >

          <View className="bg-blue-600 pt-16 pb-8 px-6 mb-6">
            <Text className="text-white text-3xl font-bold">
              ลงทะเบียนสมาชิก
            </Text>
            <Text className="text-blue-100 text-base mt-2">
              กรุณากรอกข้อมูลให้ครบถ้วน
            </Text>
          </View>

          <View className="px-6 mt-6">

            <CustomInput
              label="ชื่อ-นามสกุล"
              placeholder="ระบุชื่อและนามสกุล"
              value={formData.fullName}
              onChangeText={(text) => handleChange("fullName", text)}
              onBlur={() => handleBlur("fullName")}
              error={errors.fullName}
              touched={touched.fullName}
              autoCapitalize="words"
            />

            <CustomInput
              label="อีเมล"
              placeholder="example@email.com"
              value={formData.email}
              onChangeText={(text) => handleChange("email", text)}
              onBlur={() => handleBlur("email")}
              error={errors.email}
              touched={touched.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <CustomInput
              label="เบอร์โทรศัพท์"
              placeholder="0812345678"
              value={formData.phone}
              onChangeText={(text) => handleChange("phone", text)}
              onBlur={() => handleBlur("phone")}
              error={errors.phone}
              touched={touched.phone}
              keyboardType="phone-pad"
              maxLength={10}
            />

            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <View pointerEvents="none">
                <CustomInput
                  label="วันเดือนปีเกิด"
                  placeholder="DD/MM/YYYY"
                  value={formatDate(formData.dateOfBirth)}
                  editable={false}
                  error={errors.dateOfBirth}
                  touched={touched.dateOfBirth}
                />
              </View>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={formData.dateOfBirth || new Date()}
                mode="date"
                display="default"
                maximumDate={new Date()}
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) handleChange("dateOfBirth", selectedDate);
                }}
              />
            )}

            <GenderSelector
                value={formData.gender}
                onChange={(val) => handleChange("gender", val)}
                error={errors.gender}
                touched={touched.gender}
            />

            <View>
                <CustomInput
                label="ที่อยู่"
                placeholder="ระบุที่อยู่จัดส่ง..."
                multiline={true}
                numberOfLines={3}
                style={{ height: 100, textAlignVertical: 'top' }}
                value={formData.address}
                onChangeText={(text) => handleChange("address", text)}
                onBlur={() => handleBlur("address")}
                error={errors.address}
                touched={touched.address}
                />
            </View>

            <CustomInput
              label="รหัสผ่าน"
              placeholder="อย่างน้อย 6 ตัวอักษร"
              value={formData.password}
              onChangeText={(text) => handleChange("password", text)}
              onBlur={() => handleBlur("password")}
              error={errors.password}
              touched={touched.password}
              secureTextEntry
              autoCapitalize="none"
            />

            <CustomInput
              label="ยืนยันรหัสผ่าน"
              placeholder="ระบุรหัสผ่านอีกครั้ง"
              value={formData.confirmPassword}
              onChangeText={(text) => handleChange("confirmPassword", text)}
              onBlur={() => handleBlur("confirmPassword")}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              secureTextEntry
              autoCapitalize="none"
            />

            <Checkbox
                label="ฉันยอมรับข้อกำหนดและเงื่อนไข"
                checked={formData.acceptTerms}
                onPress={() => handleChange("acceptTerms", !formData.acceptTerms)}
                error={errors.acceptTerms}
                touched={touched.acceptTerms}
            />

            <View className="mt-4 space-y-3">
                <CustomButton title="ลงทะเบียน" 
                onPress={handleSubmit} 
                variant="primary" 
             />
                <CustomButton title="รีเซ็ตฟอร์ม" 
                onPress={handleReset} 
                variant="secondary" 
             />
            </View>

      
            <View className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-4 ">
                <View className="flex-row items-center mb-2">
                    <Text className="text-blue-800 font-semibold text-base mb-2">คำแนะนำ</Text>
                </View>
                <Text className="text-blue-700 text-sn leading-5">
                    - กรอกข้อมูลให้ครบถ้วน {"\n"}
                    - อีเมลต้องมีรูปแบบที่ถูกต้อง {"\n"}
                    - เบอร์โทรศัพท์ต้องเป็นเลข 10 หลัก {"\n"}
                    - รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร
                </Text>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}