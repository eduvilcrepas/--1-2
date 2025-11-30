import { useState, useRef } from 'react'

function FileUpload({ onUpload, onBack }) {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    handleFile(droppedFile)
  }

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0]
    handleFile(selectedFile)
  }

  const handleFile = (selectedFile) => {
    if (selectedFile) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile)
        if (selectedFile.type.startsWith('image/')) {
          const reader = new FileReader()
          reader.onload = (e) => setPreview(e.target.result)
          reader.readAsDataURL(selectedFile)
        } else {
          setPreview(null)
        }
      } else {
        alert('PDF 또는 이미지 파일(JPG, PNG)만 업로드 가능합니다.')
      }
    }
  }

  const handleUpload = () => {
    if (file) {
      onUpload(file)
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span>뒤로가기</span>
      </button>

      <div className="glass-card p-8 md:p-12 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            학생부 업로드
          </h2>
          <p className="text-gray-600">
            학교생활기록부 파일을 업로드해 주세요
          </p>
        </div>

        {/* Upload area */}
        {!file ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative border-3 border-dashed rounded-2xl p-12 text-center cursor-pointer
              transition-all duration-300
              ${isDragging
                ? 'border-purple-500 bg-purple-50 scale-[1.02]'
                : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50/50'
              }
            `}
            style={{ borderWidth: '3px' }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileSelect}
              className="hidden"
            />

            <div className="space-y-4">
              <div className={`
                inline-flex items-center justify-center w-20 h-20 rounded-full
                transition-all duration-300
                ${isDragging ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-500'}
              `}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>

              <div>
                <p className="text-lg font-semibold text-gray-700 mb-1">
                  {isDragging ? '여기에 놓으세요!' : '파일을 드래그하거나 클릭하세요'}
                </p>
                <p className="text-sm text-gray-500">
                  PDF, JPG, PNG 파일 지원 (최대 10MB)
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-3xl opacity-30">📄</div>
            <div className="absolute bottom-4 left-4 text-3xl opacity-30">📋</div>
          </div>
        ) : (
          /* File preview */
          <div className="relative bg-gray-50 rounded-2xl p-6">
            <button
              onClick={handleRemoveFile}
              className="absolute top-3 right-3 w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-center gap-4">
              {preview ? (
                <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-lg shadow-md" />
              ) : (
                <div className="w-20 h-20 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{file.name}</p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    업로드 준비완료
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div className="text-sm text-blue-700">
              <p className="font-semibold mb-1">업로드 팁</p>
              <ul className="space-y-1 text-blue-600">
                <li>• 학교에서 발급받은 학교생활기록부를 업로드해 주세요</li>
                <li>• 글자가 선명하게 보이는 파일을 권장합니다</li>
                <li>• 개인정보는 안전하게 보호됩니다</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Submit button */}
        <button
          onClick={handleUpload}
          disabled={!file}
          className={`
            w-full mt-6 py-4 rounded-xl font-bold text-lg transition-all duration-300
            ${file
              ? 'btn-primary'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {file ? '분석 시작하기 🚀' : '파일을 선택해 주세요'}
        </button>
      </div>
    </div>
  )
}

export default FileUpload
