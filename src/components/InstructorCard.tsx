import { useState, useRef, useEffect } from 'react';
import { Camera, Upload } from 'lucide-react';
import type { Instructor } from '../data/instructors';

export interface CardTheme {
  bg: string;         // 카드 배경 그라디언트
  topBar: string;     // 상단 컬러 바
  photoBg: string;    // 사진 없을 때 원형 배경
  nameColor: string;  // 이름 색상
  roleColor: string;  // 역할 색상
  bulletColor: string;// 불릿 색상
  badgeBg: string;    // 카메라 배지 배경
  badgeText: string;  // 카메라 배지 아이콘
}

interface Props {
  instructor: Instructor;
  theme: CardTheme;
}

export default function InstructorCard({ instructor, theme }: Props) {
  const [photo, setPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(`instructor-photo-${instructor.id}`);
    if (saved) setPhoto(saved);
  }, [instructor.id]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('5MB 이하 이미지만 업로드 가능합니다.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setPhoto(result);
      localStorage.setItem(`instructor-photo-${instructor.id}`, result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`bg-gradient-to-br ${theme.bg} rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}>
      {/* 상단 컬러 바 */}
      <div className={`h-2 w-full ${theme.topBar}`} />

      <div className="p-6">
        {/* 사진 영역 */}
        <div
          className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden cursor-pointer group shadow-md"
          onClick={() => fileInputRef.current?.click()}
          role="button"
          aria-label={`${instructor.name} 사진 업로드`}
        >
          {photo ? (
            <img src={photo} alt={`${instructor.name} 교수 사진`} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full flex items-center justify-center ${theme.photoBg} text-white text-4xl font-bold`}>
              {instructor.name[0]}
            </div>
          )}
          {/* hover 오버레이 */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center">
            <Upload className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition" />
          </div>
          {/* 사진 없을 때 카메라 배지 */}
          {!photo && (
            <div className={`absolute bottom-1 right-1 ${theme.badgeBg} rounded-full p-1.5 shadow`}>
              <Camera className={`w-3.5 h-3.5 ${theme.badgeText}`} />
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoUpload}
          />
        </div>

        {/* 이름 및 역할 */}
        <h3 className={`text-2xl font-extrabold text-center ${theme.nameColor} mb-1`}>
          {instructor.name}
        </h3>
        <p className={`text-center text-xs font-semibold ${theme.roleColor} mb-4`}>
          {instructor.role}
        </p>

        {/* 구분선 */}
        <div className={`h-px w-12 mx-auto mb-4 ${theme.topBar} opacity-40 rounded-full`} />

        {/* 경력 목록 */}
        <ul className="space-y-1.5 text-xs text-gray-700">
          {instructor.career.map((item, idx) => (
            <li key={idx} className="flex break-keep">
              <span className={`${theme.bulletColor} mr-1.5 flex-shrink-0 font-bold`}>•</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
